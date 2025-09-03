const express = require("express");
const router = express.Router();
const {
  createTeamMember,
  getTeamMembers,
  getTeamMemberById,
  updateTeamMember,
  deleteTeamMember,
} = require("../controllers/teamController");

const upload = require("../middleware/upload"); // multer cloudinary setup
const { protect } = require("../middleware/authMiddleware"); // if admin-only

// Routes
router.post("/", protect, upload.single("image"), createTeamMember);
router.get("/", getTeamMembers);
router.get("/:id", getTeamMemberById);
router.put("/:id", protect, upload.single("image"), updateTeamMember);
router.delete("/:id", protect, deleteTeamMember);

module.exports = router;
