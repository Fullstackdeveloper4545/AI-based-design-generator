import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY || "";
const TARGET_DIMS = 1536; // Match Atlas Vector Search index dimensions
let client;
if (apiKey) {
  client = new OpenAI({ apiKey });
}

function toFixedDims(vector, dims = TARGET_DIMS) {
  if (!Array.isArray(vector)) return new Array(dims).fill(0);
  if (vector.length === dims) return vector;
  if (vector.length > dims) return vector.slice(0, dims);
  // pad
  return vector.concat(new Array(dims - vector.length).fill(0));
}

export async function getEmbedding(text) {
  if (!client) {
    // Fallback: deterministic numeric vector with fixed dimensions for local dev
    const pseudo = new Array(TARGET_DIMS).fill(0).map((_, i) => ((text.charCodeAt(i % text.length) || 0) % 97) / 100);
    return pseudo;
  }
  const res = await client.embeddings.create({ model: "text-embedding-3-small", input: text });
  return toFixedDims(res.data[0].embedding, TARGET_DIMS);
}

export const embeddingDims = TARGET_DIMS;


