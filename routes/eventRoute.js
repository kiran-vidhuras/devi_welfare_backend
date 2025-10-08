const express = require("express");
const router = express.Router();
const {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
  getEventById,
} = require("../controllers/eventController");
const upload = require("../middleware/upload");
const { protect } = require("../middleware/authMiddleware");

// Upload multiple images
// router.post("/", protect, upload.array("images", 10), createEvent);
router.post("/", protect, upload.array("images", 5), createEvent);
router.get("/", getEvents);
router.get("/:id", getEventById);
router.put("/:id", protect, upload.array("images", 5), updateEvent);
// router.delete("/:id", protect, deleteEvent);
router.delete("/:id", protect, upload.array("images", 5), deleteEvent);
module.exports = router;
