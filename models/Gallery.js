const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["image", "video"], // differentiate
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    title: {
      type: String,
    },
    description: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Gallery", gallerySchema);
