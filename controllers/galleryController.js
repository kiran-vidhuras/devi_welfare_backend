const Gallery = require("../models/Gallery");

// Upload media (image/video)
exports.uploadMedia = async (req, res) => {
  try {
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const mediaDocs = files.map((file) => ({
      type: file.mimetype.startsWith("video") ? "video" : "image",
      url: file.path,
      title: req.body.title,
      description: req.body.description,
    }));

    const savedMedia = await Gallery.insertMany(mediaDocs);

    res.status(201).json({
      message: "Media uploaded successfully",
      data: savedMedia,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error uploading media", error: error.message });
  }
};

// Get all gallery media
exports.getGallery = async (req, res) => {
  try {
    const media = await Gallery.find().sort({ createdAt: -1 });
    res.status(200).json(media);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching gallery", error: error.message });
  }
};

// Delete media
exports.deleteMedia = async (req, res) => {
  try {
    const media = await Gallery.findByIdAndDelete(req.params.id);
    if (!media) return res.status(404).json({ message: "Media not found" });

    res.status(200).json({ message: "Media deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting media", error: error.message });
  }
};
