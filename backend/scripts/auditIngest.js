// Audit ingestion coverage for Tamagui/components/themes/etc.
// Compares files present on disk with documents stored in MongoDB.
// Usage (from backend/):
//   node scripts/auditIngest.js --library tamagui
//   node scripts/auditIngest.js --roots "../node_modules/@tamagui,../node_modules/tamagui,../app" --library tamagui

import fs from 'fs';
import path from 'path';
import url from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../db.js';

dotenv.config();

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const BASE_DIR = process.cwd();

const args = process.argv.slice(2);
const arg = (key, def = undefined) => {
  const idx = args.findIndex(a => a === `--${key}`);
  if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--')) return args[idx + 1];
  const flag = args.find(a => a.startsWith(`--${key}=`));
  if (flag) return flag.split('=')[1];
  return def;
};

const DEFAULT_ROOTS = ['../node_modules/@tamagui', '../node_modules/tamagui'];
const ROOTS_ARG = arg('roots');
const ROOT_DIRS = (ROOTS_ARG ? ROOTS_ARG.split(',') : DEFAULT_ROOTS)
  .map(p => path.resolve(BASE_DIR, p.trim()))
  .filter(Boolean);
const LIBRARY = arg('library', 'tamagui');
const EXTS = (arg('exts', '.tsx,.ts,.jsx,.js,.json') || '').split(',').map(e => e.trim().toLowerCase());
const INCLUDE_RE = arg('include') ? new RegExp(arg('include')) : null;
const EXCLUDE_RE = arg('exclude') ? new RegExp(arg('exclude')) : null;

const uiComponentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, index: true },
  library: { type: String, required: true, index: true },
  kind: { type: String, default: 'component', index: true },
  category: { type: String, default: '' },
  codeHash: { type: String, default: '' },
}, { collection: 'ui_components' });

const UIComponent = mongoose.models.UIComponent || mongoose.model('UIComponent', uiComponentSchema);

function walkFiles(root) {
  const results = [];
  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (['node_modules', '.git', 'dist', 'build', '.next'].includes(e.name)) continue;
        walk(full);
      } else {
        const ext = path.extname(e.name).toLowerCase();
        if (!EXTS.includes(ext)) continue;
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

function expandTamaguiRoots(base) {
  const expanded = [];
  if (!fs.existsSync(base)) return expanded;
  const entries = fs.readdirSync(base, { withFileTypes: true });
  for (const e of entries) {
    if (!e.isDirectory()) continue;
    const pkgDir = path.join(base, e.name);
    const candidates = [pkgDir, path.join(pkgDir, 'src'), path.join(pkgDir, 'packages'), path.join(pkgDir, 'components')];
    for (const c of candidates) {
      if (fs.existsSync(c)) expanded.push(c);
    }
  }
  return expanded;
}

function nameFromPath(root, file) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const base = path.basename(rel, path.extname(rel));
  return `${LIBRARY}:${base}`;
}

async function main() {
  console.log(`Audit start -> roots: ${ROOT_DIRS.join(', ')} library: ${LIBRARY}`);
  await connectDB();

  let aggregated = [];
  for (const root of ROOT_DIRS) {
    const rootsToScan = [root, ...expandTamaguiRoots(root)];
    for (const r of rootsToScan) {
      aggregated.push(...walkFiles(r));
    }
  }
  const fsSet = new Set(aggregated.map(f => nameFromPath(ROOT_DIRS[0], f)));

  const dbDocs = await UIComponent.find({ library: LIBRARY }).select('name kind').lean();
  const dbSet = new Set(dbDocs.map(d => d.name));

  const missing = [...fsSet].filter(n => !dbSet.has(n));
  const extra = [...dbSet].filter(n => !fsSet.has(n));

  console.log(`Files discovered: ${fsSet.size}`);
  console.log(`DB docs (${LIBRARY}): ${dbDocs.length}`);
  console.log(`Missing in DB: ${missing.length}`);
  console.log(`Extra in DB (no longer on disk): ${extra.length}`);

  if (missing.length > 0) {
    console.log('Sample missing:', missing.slice(0, 20));
  }

  await mongoose.connection.close();
}

main().catch((e) => {
  console.error('Fatal:', e);
  process.exit(1);
});


