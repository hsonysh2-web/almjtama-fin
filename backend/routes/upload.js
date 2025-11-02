import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { auth, allow } from "../middleware/auth.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDir = path.join(__dirname, "..", "uploads");
if(!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive:true });

const storage = multer.diskStorage({
  destination: (_, __, cb)=> cb(null, uploadDir),
  filename:    (_, file, cb)=> cb(null, Date.now()+"-"+file.originalname.replace(/\s+/g,"_"))
});
const upload = multer({ storage });

const router = express.Router();
router.use("/files", express.static(uploadDir));

router.post("/", auth, allow("editor","admin"), upload.single("image"), (req,res)=>{
  const rel = `/api/upload/files/${req.file.filename}`;
  res.json({ success:true, url: rel });
});

export default router;
