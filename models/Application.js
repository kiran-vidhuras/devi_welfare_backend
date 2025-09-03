const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    guardianName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    aadhaar: { type: String, required: true }, // Cloudinary URL
    certificate: { type: String }, // Cloudinary URL
    chooseCause: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
