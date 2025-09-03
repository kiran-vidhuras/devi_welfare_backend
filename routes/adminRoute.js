const express = require("express");
const router = express.Router();
const {
  loginAdmin,
  getAdminProfile,
  updateAdminProfile,
} = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");

// POST /api/admin/login
router.post("/login", loginAdmin);

// GET /api/admin/profile
router.get("/profile", protect, getAdminProfile);

// PUT /api/admin/profile
router.put("/profile", protect, updateAdminProfile);

module.exports = router;
