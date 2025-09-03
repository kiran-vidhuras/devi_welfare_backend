const TeamMember = require("../models/TeamMember");

// Create a new team member
const createTeamMember = async (req, res) => {
  try {
    const { name, position, description, facebookLink, instaLink } = req.body;

    const image = req.file ? req.file.path : null; // Cloudinary url from multer-storage-cloudinary

    const member = await TeamMember.create({
      name,
      position,
      description,
      image,
      facebookLink,
      instaLink,
    });

    res.status(201).json(member);
  } catch (err) {
    console.error("Create Team Member Error:", err);
    res.status(500).json({ message: "Failed to add member" });
  }
};

// Get all team members
const getTeamMembers = async (req, res) => {
  try {
    const members = await TeamMember.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch team members" });
  }
};

// Get single member
const getTeamMemberById = async (req, res) => {
  try {
    const member = await TeamMember.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });
    res.json(member);
  } catch (err) {
    res.status(500).json({ message: "Error fetching member" });
  }
};

// Update member
const updateTeamMember = async (req, res) => {
  try {
    const { name, position, description, facebookLink, instaLink } = req.body;
    const updateData = { name, position, description, facebookLink, instaLink };

    if (req.file) {
      updateData.image = req.file.path;
    }

    const member = await TeamMember.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
      }
    );

    if (!member) return res.status(404).json({ message: "Member not found" });

    res.json(member);
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ message: "Failed to update member" });
  }
};

// Delete member
const deleteTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findByIdAndDelete(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });
    res.json({ message: "Member removed" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete member" });
  }
};

module.exports = {
  createTeamMember,
  getTeamMembers,
  getTeamMemberById,
  updateTeamMember,
  deleteTeamMember,
};
