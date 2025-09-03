const express = require("express");
const router = express.Router();
const {
  createContact,
  getContacts,
} = require("../controllers/contactController");
const { protect } = require("../middleware/authMiddleware");
// Public Route - Contact Us Form
router.post("/", createContact);

// Admin Route - View All Messages
router.get("/", protect, getContacts);

module.exports = router;
