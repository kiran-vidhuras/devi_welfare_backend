const Donation = require("../models/Donation");

// @desc Create Donation
// @route POST /api/donations
exports.createDonation = async (req, res) => {
  try {
    const { fullName, email, phone, address, amount, service, message } =
      req.body;

    if (
      !fullName ||
      !email ||
      !phone ||
      !address ||
      !amount ||
      !service ||
      !message
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const donation = await Donation.create({
      fullName,
      email,
      phone,
      address,
      amount,
      service,
      message,
    });

    res.status(201).json({ message: "Donation saved successfully", donation });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc Get All Donations
// @route GET /api/donations
exports.getDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
