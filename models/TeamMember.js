const mongoose = require("mongoose");

const teamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    position: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String }, // URL (Cloudinary)
    facebookLink: { type: String },
    instaLink: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TeamMember", teamMemberSchema);
