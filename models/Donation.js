const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    amount: { type: Number, required: true },
    service: { type: String, required: true },
    message: { type: String, required: true }, // e.g. "Food Help", "Medical", "Education"
  },
  { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);
