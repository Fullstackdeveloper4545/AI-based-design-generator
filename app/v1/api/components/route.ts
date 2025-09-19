import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { connectMongo, ComponentModel } from "@/app/v1/lib/mongo";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const DIMS = 1536;

async function embed(text: string): Promise<number[]> {
  const res = await openai.embeddings.create({ model: "text-embedding-3-small", input: text });
  const v = res.data[0].embedding as number[];
  if (v.length === DIMS) return v;
  if (v.length > DIMS) return v.slice(0, DIMS);
  return v.concat(new Array(DIMS - v.length).fill(0));
}

export async function POST(req: NextRequest) {
  // Route dispatch based on subpath via method override
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action") || "create";

  if (action === "search") return searchComponents(req);
  return createComponent(req);
}

async function createComponent(req: NextRequest) {
  try {
    await connectMongo();
    const { name, description = "", code = "" } = await req.json();
    if (!name) return NextResponse.json({ message: "name is required" }, { status: 400 });
    const text = `${description}\n${code}`.trim();
    const embedding = await embed(text);
    const doc = await ComponentModel.create({ name, description, code, embedding });
    return NextResponse.json({ success: true, id: doc._id.toString() });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message || "Server error" }, { status: 500 });
  }
}

async function searchComponents(req: NextRequest) {
  try {
    await connectMongo();
    const { query = "" } = await req.json();
    if (!query) return NextResponse.json({ results: [] });
    const q = await embed(query);

    // Atlas vector search pipeline
    const results = await ComponentModel.aggregate([
      {
        $vectorSearch: {
          index: "component_embedding_index",
          path: "embedding",
          queryVector: q,
          numCandidates: 100,
          limit: 5,
        },
      },
      {
        $project: {
          name: 1,
          description: 1,
          code: 1,
          score: { $meta: "vectorSearchScore" },
        },
      },
    ]);

    return NextResponse.json({ results });
  } catch (err: any) {
    // Fallback to cosine similarity in-app if index not ready
    try {
      const { query = "" } = await req.json();
      const q = await embed(query);
      const docs = await ComponentModel.find({}, { name: 1, description: 1, code: 1, embedding: 1 }).lean();
      const qNorm = Math.sqrt(q.reduce((s, v) => s + v * v, 0)) || 1;
      const scored = docs
        .map((d: any) => {
          const v: number[] = Array.isArray(d.embedding) ? d.embedding : [];
          const len = Math.max(v.length, q.length);
          let dot = 0, vSum = 0;
          for (let i = 0; i < len; i++) {
            const vi = v[i] || 0;
            const qi = q[i] || 0;
            dot += vi * qi;
            vSum += vi * vi;
          }
          const vNorm = Math.sqrt(vSum) || 1;
          const score = dot / (qNorm * vNorm);
          return { name: d.name, description: d.description, code: d.code, score };
        })
        .sort((a: any, b: any) => b.score - a.score)
        .slice(0, 5);
      return NextResponse.json({ results: scored });
    } catch (e: any) {
      return NextResponse.json({ results: [], message: e?.message || "Server error" }, { status: 500 });
    }
  }
}


