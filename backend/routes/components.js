import express from "express";
import Component from "../models/Component.js";
import { getEmbedding, embeddingDims } from "../services/embeddings.js";
import mongoose from "mongoose";

const router = express.Router();

// Upsert a component with embedding
router.post("/upsert", async (req, res) => {
  try {
    const { id, name, type, description, imageUrl, designUrl, metadata, ownerId, text, code, language, tags, sessionId, messageId } = req.body;

    if (!name) return res.status(400).json({ message: "name is required" });

    // Build text for embedding from fields
    const embeddingText = text || [name, type, description, code].filter(Boolean).join(". ");
    const embedding = await getEmbedding(embeddingText);

    const update = { name, type, description, imageUrl, designUrl, metadata, ownerId, embedding, code, language, tags, sessionId, messageId, source: "chat" };
    const comp = await Component.findOneAndUpdate(
      id ? { _id: id } : { name, ownerId: ownerId || undefined },
      update,
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return res.json({ component: comp });
  } catch (err) {
    console.error("/api/components/search error:", err);
    return res.status(500).json({ message: "Server error", error: err?.message || String(err) });
  }
});

// Fetch by session
router.get("/by-session/:sessionId", async (req, res) => {
  try {
    const { sessionId } = req.params;
    const comps = await Component.find({ sessionId }).sort({ createdAt: -1 });
    return res.json({ components: comps });
  } catch (err) {
    console.error("/api/components/by-session error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});
// Batch save components generated from chat
router.post("/from-chat", async (req, res) => {
  try {
    const { sessionId, messageId, ownerId, items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "items array is required" });
    }
    const saved = [];
    for (const it of items) {
      const { name, type, description, imageUrl, designUrl, metadata, text, tags, code, language } = it;
      if (!name) continue;
      const embeddingText = text || [name, type, description, code].filter(Boolean).join(". ");
      const embedding = await getEmbedding(embeddingText);
      const comp = await Component.create({
        name,
        type,
        description,
        imageUrl,
        designUrl,
        metadata,
        embedding,
        ownerId,
        source: "chat",
        sessionId,
        messageId,
        tags,
        code,
        language,
      });
      saved.push(comp);
    }
    return res.status(201).json({ components: saved });
  } catch (err) {
    console.error("/api/components/from-chat error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Vector search using Atlas $vectorSearch aggregation
router.post("/search", async (req, res) => {
  try {
    const { query, ownerId, limit = 10, forceFallback = false, debug = false } = req.body;
    if (!query) return res.status(400).json({ message: "query is required" });

    const queryEmbedding = await getEmbedding(query);

    // Helper for app-side cosine similarity fallback
    const runFallback = async () => {
      try {
        let match = {};
        if (ownerId) {
          try { match = { ownerId: new mongoose.Types.ObjectId(ownerId) }; } catch (e) { match = {}; }
        }
        const docs = await Component.find(match, { embedding: 1, name: 1, type: 1, description: 1, imageUrl: 1, designUrl: 1, metadata: 1 }).lean();
        const q = Array.isArray(queryEmbedding) ? queryEmbedding : [];
        const qNorm = Math.sqrt(q.reduce((s, v) => s + v * v, 0)) || 1;
        const scored = (docs || []).map(d => {
          const v = Array.isArray(d?.embedding) ? d.embedding : [];
          const len = Math.max(q.length, v.length);
          let dot = 0; let vSum = 0;
          for (let i = 0; i < len; i++) {
            const qi = q[i] || 0; const vi = v[i] || 0;
            dot += qi * vi; vSum += vi * vi;
          }
          const vNorm = Math.sqrt(vSum) || 1;
          const score = dot / (qNorm * vNorm);
          return { ...d, score };
        }).sort((a, b) => b.score - a.score).slice(0, Math.min(50, limit));
        return res.json({ results: scored, engine: "fallback" });
      } catch (fallbackErr) {
        console.error("fallback search error:", fallbackErr);
        return res.json({ results: [], engine: "fallback", error: fallbackErr?.message || String(fallbackErr) });
      }
    };

    if (forceFallback) {
      return await runFallback();
    }

    // Requires Atlas Vector Search index named 'component_embedding_index'
    let matchStage = undefined;
    if (ownerId) {
      try {
        matchStage = { $match: { ownerId: new mongoose.Types.ObjectId(ownerId) } };
      } catch (_) {
        matchStage = undefined;
      }
    }
    const pipeline = [
      {
        $vectorSearch: {
          index: "component_embedding_index",
          path: "embedding",
          queryVector: queryEmbedding,
          numCandidates: Math.max(100, limit * 10),
          limit: Math.min(50, limit),
        },
      },
      matchStage,
      { $project: { name: 1, type: 1, description: 1, imageUrl: 1, designUrl: 1, metadata: 1, score: { $meta: "vectorSearchScore" } } },
    ].filter(Boolean);
    try {
      const results = await Component.aggregate(pipeline);
      return res.json({ results, engine: "atlas" });
    } catch (e) {
      return await runFallback();
    }
  } catch (err) {
    console.error("/api/components/search error:", err);
    const payload = { message: "Server error" };
    if (debug) {
      payload.error = err?.message || String(err);
      payload.stack = err?.stack;
    }
    return res.status(500).json(payload);
  }
});

export default router;


