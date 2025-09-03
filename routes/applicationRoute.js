const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  createApplication,
  getApplications,
} = require("../controllers/applicationController");
const { protect } = require("../middleware/authMiddleware");
// Upload Aadhaar & Certificate files
router.post(
  "/",
  upload.fields([
    { name: "aadhaar", maxCount: 1 },
    { name: "certificate", maxCount: 1 },
  ]),
  createApplication
);

router.get("/", protect, getApplications);

module.exports = router;
