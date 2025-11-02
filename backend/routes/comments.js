import express from "express";
import Comment from "../models/Comment.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/:articleId", async (req,res)=>{
  try{
    const rows = await Comment.find({ articleId: req.params.articleId }).sort({ createdAt: -1 });
    res.json(rows);
  }catch(e){ res.status(500).json({message:e.message}); }
});

router.post("/:articleId", auth, async (req,res)=>{
  try{
    const { text } = req.body;
    if(!text) return res.status(400).json({message:"النص مطلوب"});
    const doc = await Comment.create({
      articleId: req.params.articleId,
      userId: req.user.id,
      name: req.user.name || "",
      text
    });
    res.json({ success:true, id: doc._id });
  }catch(e){ res.status(500).json({message:e.message}); }
});

router.delete("/:id", auth, async (req,res)=>{
  try{
    const doc = await Comment.findById(req.params.id);
    if(!doc) return res.status(404).json({message:"Not found"});
    if(String(doc.userId) !== req.user.id && req.user.role!=="admin"){
      return res.status(403).json({message:"Forbidden"});
    }
    await Comment.findByIdAndDelete(doc._id);
    res.json({ success:true });
  }catch(e){ res.status(500).json({message:e.message}); }
});

export default router;
