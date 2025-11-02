import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name:   { type: String, required: true },
    email:  { type: String, required: true, unique: true, index: true },
    password: { type: String }, // optional for Google-only accounts
    avatar: { type: String, default: "" },
    role:   { type: String, enum: ["user","editor","admin"], default: "user" }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
