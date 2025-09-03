const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    images: [
      {
        url: { type: String, required: true },
        public_id: { type: String, required: true },
      },
    ],
    title: { type: String, required: true },
    description: { type: String, required: true },
    year: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
