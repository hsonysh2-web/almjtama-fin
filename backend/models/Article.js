import mongoose from "mongoose";
import slugify from "slugify";

const articleSchema = new mongoose.Schema(
  {
    title:   { type: String, required: true },
    slug:    { type: String, unique: true, index: true },
    section: { type: String, enum: ["top","politics","economy","tech","society","religion","weather"], default: "top", index: true },
    summary: { type: String, default: "" },
    content: { type: String, default: "" },
    image_url: { type: String, default: "" },
    author_name: { type: String, default: "" },     // optional
    author_avatar: { type: String, default: "" },   // optional
    is_urgent: { type: Boolean, default: false },
    tags:   [{ type: String }],
    status: { type: String, enum: ["draft","published"], default: "published", index: true },
    views:  { type: Number, default: 0 }
  },
  { timestamps: true }
);

articleSchema.pre("save", function(next){
  if (!this.slug) this.slug = slugify(this.title, { lower: true, strict: true });
  next();
});

export default mongoose.model("Article", articleSchema);
