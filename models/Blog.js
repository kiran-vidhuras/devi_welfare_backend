const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    image: { type: String }, // Cloudinary URL
    content: { type: String, required: true },
    publishedDate: { type: Date, default: Date.now },
    impact: { type: String }, // optional short summary/impact
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", blogSchema);
