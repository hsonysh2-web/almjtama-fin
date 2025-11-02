import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    articleId: { type: mongoose.Schema.Types.ObjectId, ref: "Article", required: true, index: true },
    userId:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name:      { type: String, default: "" },
    text:      { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Comment", commentSchema);
