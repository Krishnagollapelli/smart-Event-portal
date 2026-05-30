// analyticsController.js
const Registration = require("../models/Registration");
const Event = require("../models/Event");
const { exportRegistrationsToCSV } = require("../utils/csvUtils");

const getRegistrationAnalytics = async (req, res) => {
  try {
    const matchQuery =
      req.user.role === "organizer" ? { organizer: req.user._id } : {};

    const events = await Event.find(matchQuery).select("_id");
    const eventIds = events.map((e) => e._id);

    const registrations = await Registration.aggregate([
      { $match: { event: { $in: eventIds } } },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    res.json({ success: true, data: registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAttendanceAnalytics = async (req, res) => {
  try {
    const matchQuery =
      req.user.role === "organizer" ? { organizer: req.user._id } : {};

    const events = await Event.find(matchQuery).select("_id title");
    const stats = [];

    for (const event of events) {
      const total = await Registration.countDocuments({ event: event._id });
      const present = await Registration.countDocuments({
        event: event._id,
        attendanceStatus: "present",
      });
      stats.push({
        event: event.title,
        total,
        present,
        absent: total - present,
      });
    }

    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const exportEventCSV = async (req, res) => {
  try {
    const { eventId } = req.params;
    const event = await Event.findById(eventId);
    if (!event)
      return res
        .status(404)
        .json({ success: false, message: "Event not found." });

    if (
      req.user.role !== "admin" &&
      event.organizer.toString() !== req.user._id.toString()
    ) {
      return res
        .status(403)
        .json({ success: false, message: "Not authorized." });
    }

    const registrations = await Registration.find({ event: eventId })
      .populate("participant", "name email phone")
      .populate("event", "title date")
      .lean();

    const csv = exportRegistrationsToCSV(registrations);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="event-registrations-${eventId}.csv"`,
    );
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getRegistrationAnalytics,
  getAttendanceAnalytics,
  exportEventCSV,
};
