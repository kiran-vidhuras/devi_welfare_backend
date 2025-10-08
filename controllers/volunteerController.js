const Volunteer = require("../models/Volunteer");

// @desc    Submit Volunteer form
// @route   POST /api/volunteer
// @access  Public
exports.createVolunteer = async (req, res) => {
  try {
    const { firstname, email, subject, message } = req.body;

    if (!firstname || !email || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 👇 Cloudinary gives file path as secure_url
    const uploadCV = req.file ? req.file.path : null;

    if (!uploadCV) {
      return res.status(400).json({ message: "CV upload is required" });
    }

    const volunteer = await Volunteer.create({
      firstname,
      email,
      subject,
      uploadCV,
      message,
    });

    res.status(201).json({
      message: "Volunteer form submitted successfully",
      volunteer,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Get all volunteer submissions (Admin use)
// @route   GET /api/volunteer
// @access  Private/Admin
exports.getVolunteers = async (req, res) => {
  try {
    const volunteers = await Volunteer.find().sort({ createdAt: -1 });
    res.json(volunteers);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
