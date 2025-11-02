import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";

const router = express.Router();
const gClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// register via email
router.post("/register", async (req,res)=>{
  try{
    const { name, email, password, confirmPassword } = req.body;
    if(password !== confirmPassword) return res.status(400).json({message:"كلمة المرور غير متطابقة"});
    const exist = await User.findOne({email});
    if(exist) return res.status(400).json({message:"الإيميل مستخدم مسبقًا"});
    const hashed = await bcrypt.hash(password,10);
    const user = await User.create({ name, email, password: hashed });
    res.json({ success:true, user:{ id:user._id, name:user.name, email:user.email, role:user.role } });
  }catch(e){ res.status(500).json({message:e.message}); }
});

// login via email
router.post("/login", async (req,res)=>{
  try{
    const { email, password } = req.body;
    const user = await User.findOne({email});
    if(!user) return res.status(404).json({message:"المستخدم غير موجود"});
    if(!user.password) return res.status(400).json({message:"حساب Google – استخدم زر Google"});
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(401).json({message:"كلمة المرور خاطئة"});
    const token = jwt.sign({ id:user._id, role:user.role, name:user.name }, process.env.JWT_SECRET, { expiresIn:"7d" });
    res.json({ success:true, token, user: { id:user._id, name:user.name, email:user.email, role:user.role, avatar:user.avatar } });
  }catch(e){ res.status(500).json({message:e.message}); }
});

// Google login (ID token)
router.post("/google", async (req,res)=>{
  try{
    const { credential } = req.body;
    if(!credential) return res.status(400).json({message:"Missing token"});
    const ticket = await gClient.verifyIdToken({ idToken: credential, audience: process.env.GOOGLE_CLIENT_ID });
    const payload = ticket.getPayload();
    const email = payload.email;
    const name  = payload.name || email.split("@")[0];
    const avatar = payload.picture || "";

    let user = await User.findOne({ email });
    if(!user) user = await User.create({ name, email, avatar, password: "" });

    const token = jwt.sign({ id:user._id, role:user.role, name:user.name }, process.env.JWT_SECRET, { expiresIn:"7d" });
    res.json({ success:true, token, user: { id:user._id, name:user.name, email:user.email, role:user.role, avatar:user.avatar } });
  }catch(e){ res.status(500).json({message:e.message}); }
});

// change role (admin or via DB tool)
router.put("/role/:userId", async (req,res)=>{
  try{
    const { role } = req.body;
    const updated = await User.findByIdAndUpdate(req.params.userId, { role }, { new:true });
    res.json({ success:true, user: updated });
  }catch(e){ res.status(500).json({message:e.message}); }
});

export default router;
