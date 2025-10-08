const Event = require("../models/Event");

// @desc Create new Event with multiple images
// @route POST /api/events
// @access Private (Admin)
exports.createEvent = async (req, res) => {
  try {
    const { title, description, year } = req.body;

    if (!title || !description || !year) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const images = req.files.map((file) => ({
      url: file.path,
      public_id: file.filename,
    }));

    const event = await Event.create({
      title,
      description,
      year,
      images,
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: "Error creating event", error });
  }
};

// @desc Get all Events
// @route GET /api/events
// @access Public
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ year: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Error fetching events", error });
  }
};

// @desc Get single Event by ID
// @route GET /api/events/:id
// @access Public
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ message: "Error fetching event", error });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const { title, description, year, removeImages } = req.body;

    // Find event
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // ✅ Update text fields if provided
    if (title) event.title = title;
    if (description) event.description = description;
    if (year) event.year = year;

    // ✅ Handle removeImages (array of public_ids to delete)
    if (removeImages && Array.isArray(JSON.parse(removeImages))) {
      const toRemove = JSON.parse(removeImages);
      event.images = event.images.filter((img) => {
        if (toRemove.includes(img.public_id)) {
          cloudinary.uploader.destroy(img.public_id); // delete from cloudinary
          return false; // remove from DB
        }
        return true;
      });
    }

    // ✅ Handle new uploaded images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file) => ({
        url: file.path,
        public_id: file.filename,
      }));
      event.images.push(...newImages);
    }

    const updatedEvent = await event.save();

    res.json({
      message: "Event updated successfully",
      event: updatedEvent,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating event", error });
  }
};

// @desc Delete Event
// @route DELETE /api/events/:id
// @access Private (Admin)
const cloudinary = require("../config/cloudinary");

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // delete images from Cloudinary
    for (let img of event.images) {
      await cloudinary.uploader.destroy(img.public_id);
    }

    await event.deleteOne();

    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting event", error });
  }
};
