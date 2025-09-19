import express from "express";
import OpenAI from "openai";
import Component from "../models/Component.js";
import { getEmbedding } from "../services/embeddings.js";

const router = express.Router();
const openaiKey = process.env.OPENAI_API_KEY || "";
const llm = openaiKey ? new OpenAI({ apiKey: openaiKey }) : null;

// POST /api/generate/or-reuse
// Body: { prompt, sessionId?, ownerId?, messageId?, limit? }
// 1) Search existing components using prompt
// 2) If a good match exists, return it
// 3) Otherwise, call LLM to generate code, save to DB with embedding, and return it
function normalizeTsx(raw) {
  if (!raw) return "";
  let code = String(raw).trim();
  // Strip markdown fences
  code = code.replace(/^```[a-zA-Z]*\n?|```$/gms, "");
  // Ensure imports for shadcn/ui + Tamagui present
  const importCard = "import { Card } from '@/app/components/ai/ui/Card'";
  const importBtn = "import { Button } from '@/app/components/ai/ui/Button'";
  const importInput = "import { Input } from '@/app/components/ai/ui/Input'";
  const importTama = "import { YStack } from '@tamagui/core'";
  const needsCard = !/from ['"]@\/app\/components\/ai\/ui\/Card['"]/.test(code);
  const needsBtn = !/from ['"]@\/app\/components\/ai\/ui\/Button['"]/.test(code);
  const needsInput = !/from ['"]@\/app\/components\/ai\/ui\/Input['"]/.test(code);
  const needsTama = !/from ['"]@tamagui\/core['"]/.test(code);
  const header = [needsCard?importCard:null, needsBtn?importBtn:null, needsInput?importInput:null, needsTama?importTama:null]
    .filter(Boolean)
    .join("\n");
  if (header) code = header + "\n\n" + code;
  // Ensure exported Generated component exists
  const hasExported = /export\s+function\s+Generated\s*\(/.test(code) || /export\s+default\s+function\s+Generated\s*\(/.test(code);
  if (!hasExported) {
    // Try to wrap detected JSX
    const body = code.includes("return (") ? code : `return (<YStack space=\"$3\" padding=\"$3\"><Card className=\"p-6 space-y-3\"><h2 className=\"text-2xl font-semibold\">Generated</h2><Input placeholder=\"Email\"/><Input type=\"password\" placeholder=\"Password\"/><Button>Submit</Button></Card></YStack>);`;
    code = `${header?header+"\n\n":""}export function Generated(){\n  ${body}\n}`;
  }
  return code;
}

router.post("/or-reuse", async (req, res) => {
  try {
    const { prompt, sessionId, ownerId, messageId, limit = 5 } = req.body;
    if (!prompt) return res.status(400).json({ message: "prompt is required" });

    // Step 1: vector search existing components
    const queryEmbedding = await getEmbedding(prompt);
    try {
      const results = await Component.aggregate([
        { $vectorSearch: { index: "component_embedding_index", path: "embedding", queryVector: queryEmbedding, numCandidates: Math.max(100, limit*10), limit } },
        { $project: { name: 1, type: 1, description: 1, imageUrl: 1, designUrl: 1, metadata: 1, score: { $meta: "vectorSearchScore" }, code: 1, language: 1 } }
      ]);
      if (results?.length) {
        return res.json({ strategy: "reuse", components: results });
      }
    } catch (_) {
      // ignore and fallback to LLM
    }

    // Step 2: If nothing found, generate with LLM
    let code = "";
    let language = "tsx";
    if (llm) {
      const sys = [
        "You generate minimal, production-ready React/TSX UI components.",
        "Use shadcn/ui components (Button, Input, Card) and Tamagui layout (YStack).",
        "Always include proper imports for shadcn/ui components at '@/app/components/ai/ui/...'.",
        "Always include: import { YStack } from '@tamagui/core' (or use divs if Tamagui not available).",
        "Design should be modern, elegant, with spacing, rounded corners, and accessible labels.",
        "Prefer Tailwind classes for visual polish (gradients, shadows, borders).",
        "Return ONLY valid TSX code, no markdown fences, no commentary.",
        "Export a named component 'Generated' (export function Generated(){ ... })."
      ].join(" ");
      const resp = await llm.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [ { role: "system", content: sys }, { role: "user", content: prompt } ],
        temperature: 0.3
      });
      code = normalizeTsx(resp.choices?.[0]?.message?.content || "");
    } else {
      // Fallback TSX using shadcn/ui + Tamagui
      code = normalizeTsx(`
import { Card } from '@/app/components/ai/ui/Card'
import { Button } from '@/app/components/ai/ui/Button'
import { Input } from '@/app/components/ai/ui/Input'
import { YStack } from '@tamagui/core'

export function Generated(){
  return (
    <YStack space="$3" padding="$3" className="max-w-sm mx-auto">
      <Card className="p-4 space-y-3">
        <h2 className="text-xl font-semibold">Login</h2>
        <div className="space-y-2">
          <Input type="email" placeholder="Email" />
          <Input type="password" placeholder="Password" />
        </div>
        <Button className="w-full">Sign in</Button>
      </Card>
    </YStack>
  )
}
`);
    }

    const name = "GeneratedComponent";
    const description = prompt;
    const type = "other";
    const embedding = await getEmbedding([name, type, description, code].join(". "));

    const created = await Component.create({
      name,
      type,
      description,
      metadata: { from: "or-reuse" },
      embedding,
      ownerId,
      sessionId,
      messageId,
      source: "chat",
      code,
      language
    });

    return res.status(201).json({ strategy: "generate", components: [created] });
  } catch (err) {
    console.error("/api/generate/or-reuse error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;


