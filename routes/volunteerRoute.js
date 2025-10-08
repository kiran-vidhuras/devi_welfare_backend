const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload"); // 👈 your Cloudinary multer middleware
const {
  createVolunteer,
  getVolunteers,
} = require("../controllers/volunteerController");

// POST /api/volunteer - with CV upload
router.post("/", upload.single("uploadCV"), createVolunteer);

// GET /api/volunteer - admin
router.get("/", getVolunteers);

module.exports = router;
