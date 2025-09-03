const Blog = require("../models/Blog");

// ✅ Create Blog
exports.createBlog = async (req, res) => {
  try {
    console.log("DEBUG req.body:", req.body); // Log incoming body
    console.log("DEBUG req.file:", req.file); // Log incoming file

    const { title, content, publishedDate, impact } = req.body;

    let imageUrl = "";
    if (req.file) {
      imageUrl = req.file.path;
    }

    const blog = new Blog({
      title,
      image: imageUrl,
      content,
      publishedDate,
      impact,
    });

    await blog.save();
    res.status(201).json(blog);
  } catch (error) {
    console.error("Error creating blog:", error); // Log full error object
    res.status(500).json({ error: error.message, stack: error.stack }); // Return stack for debugging
  }
};
// ✅ Get All Blogs
exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ publishedDate: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get Single Blog
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Update Blog
exports.updateBlog = async (req, res) => {
  try {
    const { title, content, publishedDate, impact } = req.body;

    let updateData = { title, content, publishedDate, impact };

    if (req.file) {
      updateData.image = req.file.path; // New image
    }

    const blog = await Blog.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Delete Blog
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
