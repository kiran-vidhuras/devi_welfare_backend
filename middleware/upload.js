// middleware/upload.js
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    const isPdf = file.mimetype === "application/pdf"; // 👈 check pdf

    return {
      folder: req.uploadFolder || "general",
      allowed_formats: ["jpg", "jpeg", "png", "webp", "pdf"],
      resource_type: isPdf ? "raw" : "image", // 👈 pdfs go to raw, images stay image
      public_id: file.originalname.split(".")[0], // optional: keep filename without extension
    };
  },
});

const upload = multer({ storage });

module.exports = upload;

// // middleware/upload.js
// const multer = require("multer");
// const { CloudinaryStorage } = require("multer-storage-cloudinary");
// const cloudinary = require("../config/cloudinary");

// const storage = new CloudinaryStorage({
//   cloudinary,
//   params: async (req, file) => {
//     return {
//       folder: req.uploadFolder || "general", // fallback if not set
//       allowed_formats: ["jpg", "jpeg", "png", "webp", "pdf"], // 👈 added pdf
//       resource_type: "auto", // 👈 VERY IMPORTANT: allows both images & pdf/docs
//     };
//   },
// });

// const upload = multer({ storage });

// module.exports = upload;
