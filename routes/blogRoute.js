const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload"); // multer-cloudinary
const {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");
const { protect } = require("../middleware/authMiddleware");

// Create Blog (with image upload)
router.post("/", protect, upload.single("image"), createBlog);

// Get all blogs
router.get("/", getBlogs);

// Get single blog
router.get("/:id", getBlogById);

// Update blog
router.put("/:id", protect, upload.single("image"), updateBlog);

// Delete blog
router.delete("/:id", protect, deleteBlog);

module.exports = router;
