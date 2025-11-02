import express from "express";
import Article from "../models/Article.js";
import { auth, allow } from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (req,res)=>{
  try{
    const { section, q, limit="50", sort } = req.query;
    const where = { status:"published" };
    if(section) where.section = section;
    if(q) where.$or = [{ title: new RegExp(q,"i") }, { summary: new RegExp(q,"i") }, { tags: q }];
    const s = sort==="views" ? { views:-1 } : { createdAt:-1 };
    const rows = await Article.find(where).sort(s).limit(Number(limit));
    res.json(rows);
  }catch(e){ res.status(500).json({message:e.message}); }
});

router.get("/most", async (req,res)=>{
  try{
    const { limit="5" } = req.query;
    const rows = await Article.find({ status:"published" }).sort({ views:-1 }).limit(Number(limit));
    res.json(rows);
  }catch(e){ res.status(500).json({message:e.message}); }
});

router.get("/urgent", async (_,res)=>{
  try{
    const rows = await Article.find({ status:"published", is_urgent:true }).sort({ createdAt:-1 }).limit(10);
    res.json(rows);
  }catch(e){ res.status(500).json({message:e.message}); }
});

router.get("/:idOrSlug", async (req,res)=>{
  try{
    const k = req.params.idOrSlug;
    const row = await Article.findOne({ $or: [{_id:k}, {slug:k}] });
    if(!row) return res.status(404).json({message:"Not found"});
    await Article.updateOne({ _id: row._id }, { $inc:{ views:1 } });
    res.json(row);
  }catch(e){ res.status(500).json({message:e.message}); }
});

router.post("/", auth, allow("editor","admin"), async (req,res)=>{
  try{
    const doc = await Article.create({ ...req.body });
    res.json({ success:true, id: doc._id });
  }catch(e){ res.status(500).json({message:e.message}); }
});

router.put("/:id", auth, allow("editor","admin"), async (req,res)=>{
  try{
    const doc = await Article.findByIdAndUpdate(req.params.id, req.body, { new:true });
    res.json({ success:true, article: doc });
  }catch(e){ res.status(500).json({message:e.message}); }
});

router.delete("/:id", auth, allow("admin"), async (req,res)=>{
  try{
    await Article.findByIdAndDelete(req.params.id);
    res.json({ success:true });
  }catch(e){ res.status(500).json({message:e.message}); }
});

export default router;
