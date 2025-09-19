import express from "express";
import Session from "../models/Session.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { userId, data, expiresAt } = req.body;
    if (!userId) return res.status(400).json({ message: "userId is required" });
    const session = await Session.create({ userId, data, expiresAt });
    return res.status(201).json({ session });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const s = await Session.findById(req.params.id);
    if (!s) return res.status(404).json({ message: "Not found" });
    return res.json({ session: s });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { data, expiresAt } = req.body;
    const s = await Session.findByIdAndUpdate(req.params.id, { data, expiresAt }, { new: true });
    if (!s) return res.status(404).json({ message: "Not found" });
    return res.json({ session: s });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Session.findByIdAndDelete(req.params.id);
    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;


