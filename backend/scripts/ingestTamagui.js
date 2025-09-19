// Standalone ingestion script for Tamagui/front-end components
// - Scans a source directory for component files
// - Stores code and metadata in MongoDB
// - Generates OpenAI embeddings for semantic search (requires OPENAI_API_KEY)
//
// Usage examples (from backend/):
//   node scripts/ingestTamagui.js --rootDir ../node_modules/tamagui
//   node scripts/ingestTamagui.js --rootDir ../node_modules/@tamagui
//   node scripts/ingestTamagui.js --rootDir ../app/components --library custom
//
// Env required:
//   MONGO_URI=mongodb://localhost:27017/artifex
//   OPENAI_API_KEY=sk-...

import fs from 'fs';
import path from 'path';
import url from 'url';
import crypto from 'crypto';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import axios from 'axios';
import connectDB from '../db.js';

dotenv.config();

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
// Use process.cwd() so --rootDir is relative to where you run the script (backend/)
const BASE_DIR = process.cwd();

// Simple CLI args
const args = process.argv.slice(2);
const arg = (key, def = undefined) => {
  const idx = args.findIndex(a => a === `--${key}`);
  if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--')) return args[idx + 1];
  const flag = args.find(a => a.startsWith(`--${key}=`));
  if (flag) return flag.split('=')[1];
  return def;
};

const ROOTS_ARG = arg('roots');
const DEFAULT_ROOTS = ['../node_modules/@tamagui', '../node_modules/tamagui'];
const ROOT_DIR = path.resolve(BASE_DIR, arg('rootDir', DEFAULT_ROOTS[0]));
const ROOT_DIRS = (ROOTS_ARG ? ROOTS_ARG.split(',') : DEFAULT_ROOTS)
  .map(p => path.resolve(BASE_DIR, p.trim()))
  .filter(Boolean);
const LIBRARY = arg('library', 'tamagui');
const DRY_RUN = args.includes('--dry');
const LIMIT = Number(arg('limit', '0')) || 0; // 0 = no limit
const EXTS = (arg('exts', '.tsx,.ts,.jsx,.js,.json') || '').split(',').map(e => e.trim().toLowerCase());
const INCLUDE_RE = arg('include') ? new RegExp(arg('include')) : null;
const EXCLUDE_RE = arg('exclude') ? new RegExp(arg('exclude')) : null;

// Minimal UIComponent schema (embedded in script; no routes required)
const uiComponentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, index: true },
  library: { type: String, required: true, index: true },
  kind: { type: String, default: 'component', index: true },
  category: { type: String, default: '' },
  description: { type: String, default: '' },
  code: { type: String, required: true },
  codeHash: { type: String, default: '' },
  tags: [String],
  dependencies: [String],
  metadata: {
    size: String,
    complexity: String,
    accessibility: Boolean,
    responsive: Boolean,
  },
  embedding: { type: [Number], default: null },
  embeddingText: { type: String, default: '' },
  embeddingModel: { type: String, default: 'text-embedding-3-small' },
}, { timestamps: true, collection: 'ui_components' });

const UIComponent = mongoose.models.UIComponent || mongoose.model('UIComponent', uiComponentSchema);

// OpenAI embedding helper
async function embedTexts(texts, model = 'text-embedding-3-small') {
  if (!texts || texts.length === 0) return [];
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.warn('OPENAI_API_KEY missing. Skipping embeddings.');
    return texts.map(() => null);
  }
  const url = 'https://api.openai.com/v1/embeddings';
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`,
  };
  // Chunk if needed; here assume moderate batch
  const { data } = await axios.post(url, { input: texts, model }, { headers });
  return data.data.map((d) => d.embedding);
}

function walkFiles(root, exts = EXTS) {
  const results = [];
  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        // skip heavy dirs
        if (['node_modules', '.git', 'dist', 'build', '.next'].includes(e.name)) continue;
        walk(full);
      } else {
        const ext = path.extname(e.name).toLowerCase();
        if (!exts.includes(ext)) continue;
        const rel = path.relative(root, full).replace(/\\/g, '/');
        if (INCLUDE_RE && !INCLUDE_RE.test(rel)) continue;
        if (EXCLUDE_RE && EXCLUDE_RE.test(rel)) continue;
        results.push(full);
      }
    }
  }
  walk(root);
  return results;
}

function deriveMeta(filePath) {
  const rel = path.relative(ROOT_DIR, filePath).replace(/\\/g, '/');
  const parts = rel.split('/');
  const file = parts[parts.length - 1];
  const name = path.basename(file, path.extname(file));
  // Heuristic category: parent directory name
  const category = parts.length > 1 ? parts[parts.length - 2] : 'components';
  return { name, category, relPath: rel };
}

function expandTamaguiRoots(base) {
  // Include package subfolders for @tamagui/* packages
  const expanded = [];
  if (!fs.existsSync(base)) return expanded;
  const entries = fs.readdirSync(base, { withFileTypes: true });
  for (const e of entries) {
    if (!e.isDirectory()) continue;
    const pkgDir = path.join(base, e.name);
    // Common source locations
    const candidates = [pkgDir, path.join(pkgDir, 'src'), path.join(pkgDir, 'packages'), path.join(pkgDir, 'components')];
    for (const c of candidates) {
      if (fs.existsSync(c)) expanded.push(c);
    }
  }
  return expanded;
}

async function main() {
  console.log(`Ingest start -> rootDir: ${ROOT_DIR} library: ${LIBRARY} dry:${DRY_RUN}`);
  await connectDB();

  // Aggregate files from multiple roots (common Tamagui package locations)
  let aggregated = [];
  for (const root of ROOT_DIRS) {
    const rootsToScan = [root, ...expandTamaguiRoots(root)];
    let count = 0;
    for (const r of rootsToScan) {
      const files = walkFiles(r);
      count += files.length;
      aggregated.push(...files);
    }
    console.log(`Scanned ${root} (+subpackages) -> ${count} files`);
  }
  // De-duplicate file paths
  const seen = new Set();
  const allFiles = aggregated.filter(p => (seen.has(p) ? false : (seen.add(p), true)));
  console.log(`Found ${allFiles.length} candidate files across ${ROOT_DIRS.length} root(s)`);
  const files = LIMIT > 0 ? allFiles.slice(0, LIMIT) : allFiles;

  if (files.length === 0) {
    console.warn('No files found to ingest. Set --rootDir to a directory that contains your components (.tsx/.ts/.jsx/.js). Examples:');
    console.warn('  node scripts/ingestTamagui.js --rootDir ../app/components --library custom');
    console.warn('  node scripts/ingestTamagui.js --rootDir ../node_modules/tamagui');
    process.exit(0);
  }

  const docs = [];
  const classifyKind = (relPathLower) => {
    if (relPathLower.includes('theme') || relPathLower.includes('colors')) return 'theme';
    if (relPathLower.includes('animation') || relPathLower.includes('animate')) return 'animation';
    if (relPathLower.includes('fonts') || relPathLower.endsWith('.json')) return 'asset';
    if (relPathLower.includes('style') || relPathLower.includes('styles')) return 'style';
    return 'component';
  };

  for (const fp of files) {
    try {
      const code = fs.readFileSync(fp, 'utf-8');
      if (!code || code.length < 20) continue; // skip trivial
      const { name, category, relPath } = deriveMeta(fp);
      const codeHash = crypto.createHash('sha256').update(code).digest('hex');
      const canonicalName = `${LIBRARY}:${name}`;
      const embeddingText = `${name} ${category} ${LIBRARY} ${relPath}\n\n${code.substring(0, 4000)}`; // cap for token safety
      docs.push({
        name: canonicalName,
        library: LIBRARY,
        kind: classifyKind(relPath.toLowerCase()),
        category,
        description: `Auto-ingested from ${relPath}`,
        code,
        codeHash,
        tags: [category, LIBRARY],
        dependencies: [],
        metadata: { size: code.length + ' chars' },
        embeddingText,
      });
    } catch (e) {
      console.warn('Skip file', fp, e.message);
    }
  }

  console.log(`Prepared ${docs.length} docs. Generating embeddings...`);
  const embeddings = await embedTexts(docs.map(d => d.embeddingText));
  docs.forEach((d, i) => { d.embedding = embeddings[i]; });

  if (DRY_RUN) {
    console.log('Dry run complete. Example doc:', docs[0]);
    process.exit(0);
  }

  let inserted = 0, updated = 0, skipped = 0, errors = 0;
  for (const d of docs) {
    try {
      const existing = await UIComponent.findOne({ name: d.name }).lean();
      if (existing) {
        if (existing.codeHash === d.codeHash) {
          skipped++;
          continue;
        }
        await UIComponent.updateOne({ _id: existing._id }, { $set: d });
        updated++;
      } else {
        await UIComponent.create(d);
        inserted++;
      }
    } catch (e) {
      errors++;
      console.error('Upsert error:', e.message);
    }
  }

  console.log(`Done. Inserted: ${inserted}, Updated: ${updated}, Skipped: ${skipped}, Errors: ${errors}`);
  await mongoose.connection.close();
}

main().catch((e) => {
  console.error('Fatal:', e);
  process.exit(1);
});


