import mongoose, { Schema, models } from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGO_URI || "";

if (!MONGODB_URI) {
  console.warn("MONGODB_URI is not set. Please configure your .env.");
}

let isConnected = 0 as 0 | 1;

export async function connectMongo() {
  if (isConnected) return;
  await mongoose.connect(MONGODB_URI);
  isConnected = 1;
}

const ComponentSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    code: { type: String },
    embedding: { type: [Number], default: [] },
  },
  { timestamps: true }
);

// Avoid recompiling model in Next.js dev/edge
export const ComponentModel =
  (models as any).Component || mongoose.model("Component", ComponentSchema);


