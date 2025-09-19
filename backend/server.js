import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";        
import authRoutes from "./routes/auth.js";
import componentRoutes from "./routes/components.js";
import sessionRoutes from "./routes/sessions.js";
import generateRoutes from "./routes/generate.js";
// Removed UI Component routes per request

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Request logger to debug routing
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/components", componentRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/generate", generateRoutes);
// UI Component API removed; DB connection remains intact

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

// Fallback 404 for other /api routes
app.use("/api", (req, res) => {
  return res.status(404).json({ message: "Not found" });
});

// JSON parse error handler to avoid HTML error pages
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON payload" });
  }
  return res.status(500).json({ message: "Internal server error" });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));