const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");

dotenv.config();
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

const donationRoutes = require("./routes/donationRoute");
const adminRoutes = require("./routes/adminRoute");
const contactRoutes = require("./routes/contactRoute");
const campaignRoutes = require("./routes/campaignRoute");
const applicationRoutes = require("./routes/applicationRoute");
const galleryRoutes = require("./routes/galleryRoute");
const blogRoutes = require("./routes/blogRoute");
const eventRoutes = require("./routes/eventRoute");
const teamRoutes = require("./routes/teamRoute");
const volunteers = require("./routes/volunteerRoute");

// DB Connection
mongoose
  .connect(process.env.MONGO_URI) // no need for options in mongoose v7+
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Routes

app.use("/api/admin", adminRoutes);

app.use("/api/donations", donationRoutes);

app.use("/api/contact", contactRoutes);

app.use("/api/campaigns", campaignRoutes);

app.use("/api/applications", applicationRoutes);

app.use("/api/gallery", galleryRoutes);

app.use("/api/blogs", blogRoutes);

app.use("/api/events", eventRoutes);

app.use("/api/team", teamRoutes);

app.use("/api/volunteers", volunteers);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
