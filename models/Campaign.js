const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema(
  {
    image: { type: String, required: true }, // Cloudinary URL
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Campaign", campaignSchema);
