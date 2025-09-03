const Application = require("../models/Application");

exports.createApplication = async (req, res) => {
  try {
    const {
      fullName,
      guardianName,
      email,
      phone,
      address,
      aadhaar,
      certificate,
      chooseCause,
    } = req.body;

    const aadhaarFile = req.files["aadhaar"]
      ? req.files["aadhaar"][0].path
      : null;
    const certificateFile = req.files["certificate"]
      ? req.files["certificate"][0].path
      : null;

    const application = new Application({
      fullName,
      guardianName,
      email,
      phone,
      address,
      aadhaar: aadhaarFile,
      certificate: certificateFile,
      chooseCause,
    });

    await application.save();
    res
      .status(201)
      .json({ message: "Application submitted successfully!", application });
  } catch (error) {
    console.error("Application Error:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
