const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  uploadMedia,
  getGallery,
  deleteMedia,
} = require("../controllers/galleryController");

// Upload multiple images/videos
router.post("/upload", upload.array("media", 10), uploadMedia);

// Get all media
router.get("/", getGallery);

// Delete one
router.delete("/:id", deleteMedia);

module.exports = router;
