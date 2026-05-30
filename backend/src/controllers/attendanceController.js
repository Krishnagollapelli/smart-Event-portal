// attendanceController.js

const Registration = require("../models/Registration");
const Event = require("../models/Event");
const AuditLog = require("../models/AuditLog");
const { AUDIT_ACTIONS } = require("../config/constants");

const scanQR = async (req, res) => {
  try {
    const { qrData } = req.body;

    let parsed;
    try {
      parsed = typeof qrData === "string" ? JSON.parse(qrData) : qrData;
    } catch {
      return res
        .status(400)
        .json({ success: false, message: "Invalid QR Code format." });
    }

    const { ticketId, eventId, token } = parsed;

    if (!ticketId || !eventId || !token) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid User / Invalid Ticket" });
    }

    // Check ticket existence
    const registration = await Registration.findOne({ ticketId })
      .select("+qrToken")
      .populate("participant", "name email")
      .populate("event", "title date venue");

    if (!registration) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid User / Invalid Ticket" });
    }

    // Token validation
    if (registration.qrToken !== token) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid User / Invalid Ticket" });
    }

    // Event validation
    if (registration.event._id.toString() !== eventId) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid User / Invalid Ticket" });
    }

    // Organizer can only scan their events
    if (req.user.role === "organizer") {
      const event = await Event.findById(eventId);
      if (event.organizer.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          success: false,
          message: "Not authorized to scan tickets for this event.",
        });
      }
    }

    // Duplicate attendance check
    if (
      registration.attendanceStatus === "present" ||
      registration.status === "checked_in"
    ) {
      return res.status(400).json({
        success: false,
        message: "Ticket Already Used",
        participant: registration.participant,
      });
    }

    if (registration.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Invalid User / Invalid Ticket - Registration cancelled.",
      });
    }

    // Mark attendance
    registration.status = "checked_in";
    registration.attendanceStatus = "present";
    registration.checkInTime = new Date();
    await registration.save();

    await AuditLog.create({
      action: AUDIT_ACTIONS.ATTENDANCE_CHECKED_IN,
      performedBy: req.user._id,
      targetEvent: eventId,
      targetUser: registration.participant._id,
      details: { ticketId, eventTitle: registration.event.title },
    });

    res.json({
      success: true,
      message: "Check-in successful!",
      participant: registration.participant,
      event: registration.event,
      checkInTime: registration.checkInTime,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getEventAttendance = async (req, res) => {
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

    const attendanceList = await Registration.find({
      event: eventId,
      attendanceStatus: "present",
    })
      .populate("participant", "name email phone")
      .sort({ checkInTime: 1 });

    const total = await Registration.countDocuments({ event: eventId });
    const present = attendanceList.length;

    res.json({
      success: true,
      attendance: attendanceList,
      stats: { total, present, absent: total - present },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { scanQR, getEventAttendance };
