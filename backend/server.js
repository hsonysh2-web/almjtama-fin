import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import authRoutes from "./routes/auth.js";
import articlesRoutes from "./routes/articles.js";
import commentsRoutes from "./routes/comments.js";
import uploadRoutes from "./routes/upload.js";

dotenv.config();
const app = express();

app.use(cors({ origin: (process.env.ORIGIN?.split(",") || "*"), credentials: true }));
app.use(express.json());

app.get("/", (_,res)=> res.json({ ok:true, service:"almujtama-backend" }));

app.use("/api/auth", authRoutes);
app.use("/api/articles", articlesRoutes);
app.use("/api/comments", commentsRoutes);
app.use("/api/upload", uploadRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(()=> console.log("✅ MongoDB connected"))
  .catch(err=> console.error("DB error:", err.message));

const PORT = process.env.PORT || 4100;
app.listen(PORT, ()=> console.log(`✅ Backend running on :${PORT}`));
