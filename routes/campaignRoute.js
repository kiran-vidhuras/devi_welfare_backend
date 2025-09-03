const express = require("express");
const {
  createCampaign,
  getCampaigns,
  updateCampaign,
  deleteCampaign,
} = require("../controllers/campaignController");
const upload = require("../middleware/upload");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Admin can create campaigns
router.post("/", protect, upload.single("image"), createCampaign);

// Public can view campaigns
router.get("/", getCampaigns);

// Admin can update campaigns
router.put("/:id", protect, upload.single("image"), updateCampaign);

// Admin can delete campaigns
// router.delete("/:id", protect, deleteCampaign);
router.delete("/:id", protect, deleteCampaign);

module.exports = router;
