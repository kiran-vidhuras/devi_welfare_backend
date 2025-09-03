const Campaign = require("../models/Campaign");

// ✅ Create Campaign
exports.createCampaign = async (req, res) => {
  try {
    const { title, description } = req.body;
    const image = req.file?.path; // Cloudinary URL from multer

    if (!title || !description || !image) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const campaign = new Campaign({ title, description, image });
    await campaign.save();

    res
      .status(201)
      .json({ message: "Campaign created successfully", campaign });
  } catch (error) {
    res.status(500).json({ message: "Error creating campaign", error });
  }
};

// ✅ Get All Campaigns
exports.getCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find().sort({ createdAt: -1 });
    res.json(campaigns);
  } catch (error) {
    res.status(500).json({ message: "Error fetching campaigns", error });
  }
};

// ✅ Update Campaign
exports.updateCampaign = async (req, res) => {
  try {
    const { title, description } = req.body;
    const image = req.file?.path; // new uploaded image (if provided)

    // Find campaign
    const campaign = await Campaign.findById(req.params.id);
    if (!campaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }

    // Update fields only if provided
    if (title) campaign.title = title;
    if (description) campaign.description = description;
    if (image) campaign.image = image;

    const updatedCampaign = await campaign.save();

    res.json({
      message: "Campaign updated successfully",
      campaign: updatedCampaign,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating campaign", error });
  }
};

// ✅ Delete Campaign
exports.deleteCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndDelete(req.params.id);
    if (!campaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }
    res.json({ message: "Campaign deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting campaign", error });
  }
};
