// registrationController.js
const Registration = require("../models/Registration");
const Event = require("../models/Event");
const AuditLog = require("../models/AuditLog");
const {
  generateSecureToken,
  generateTicketId,
} = require("../utils/tokenUtils");
const { generateQRCode } = require("../utils/qrUtils");
const { sendRegistrationConfirmation } = require("../utils/emailUtils");
const { AUDIT_ACTIONS } = require("../config/constants");

const registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;

    const event = await Event.findById(eventId);
    if (!event)
      return res
        .status(404)
        .json({ success: false, message: "Event not found." });
    if (event.isCancelled)
      return res
        .status(400)
        .json({ success: false, message: "This event has been cancelled." });
    if (new Date(event.date) < new Date())
      return res
        .status(400)
        .json({ success: false, message: "This event has already passed." });

    // Duplicate check
    const existing = await Registration.findOne({
      participant: req.user._id,
      event: eventId,
    });
    if (existing)
      return res
        .status(400)
        .json({
          success: false,
          message: "You are already registered for this event.",
        });

    // Capacity check
    if (event.registeredCount >= event.capacity) {
      return res
        .status(400)
        .json({ success: false, message: "This event is fully booked." });
    }

    const ticketId = generateTicketId();
    const qrToken = generateSecureToken();

    const qrData = { ticketId, eventId, token: qrToken };
    const qrCodeData = await generateQRCode(qrData);

    const registration = await Registration.create({
      participant: req.user._id,
      event: eventId,
      ticketId,
      qrToken,
      qrCodeData,
    });

    // Increment registered count
    await Event.findByIdAndUpdate(eventId, { $inc: { registeredCount: 1 } });

    await AuditLog.create({
      action: AUDIT_ACTIONS.REGISTRATION_CREATED,
      performedBy: req.user._id,
      targetEvent: eventId,
      details: { ticketId, eventTitle: event.title },
    });

    try {
      await sendRegistrationConfirmation(
        req.user.email,
        req.user.name,
        event.title,
        ticketId,
      );
    } catch (e) {
      console.error("Confirmation email error:", e.message);
    }

    const populated = await Registration.findById(registration._id).populate(
      "event",
      "title date venue",
    );
    res.status(201).json({ success: true, registration: populated });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({
          success: false,
          message: "You are already registered for this event.",
        });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ participant: req.user._id })
      .populate("event", "title date venue category banner organizer")
      .populate({
        path: "event",
        populate: { path: "organizer", select: "name" },
      })
      .sort({ createdAt: -1 });
    res.json({ success: true, registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getEventRegistrations = async (req, res) => {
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
      .sort({ createdAt: -1 });

    res.json({ success: true, registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getTicket = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id)
      .populate("event", "title date venue category organizer")
      .populate("participant", "name email");

    if (!registration)
      return res
        .status(404)
        .json({ success: false, message: "Ticket not found." });

    if (
      req.user.role !== "admin" &&
      registration.participant._id.toString() !== req.user._id.toString()
    ) {
      return res
        .status(403)
        .json({ success: false, message: "Not authorized." });
    }

    res.json({ success: true, registration });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration)
      return res
        .status(404)
        .json({ success: false, message: "Registration not found." });

    if (registration.participant.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ success: false, message: "Not authorized." });
    }

    if (registration.status === "checked_in") {
      return res
        .status(400)
        .json({
          success: false,
          message: "Cannot cancel a checked-in registration.",
        });
    }

    registration.status = "cancelled";
    await registration.save();

    await Event.findByIdAndUpdate(registration.event, {
      $inc: { registeredCount: -1 },
    });

    await AuditLog.create({
      action: AUDIT_ACTIONS.REGISTRATION_CANCELLED,
      performedBy: req.user._id,
      targetEvent: registration.event,
      details: { ticketId: registration.ticketId },
    });

    res.json({
      success: true,
      message: "Registration cancelled successfully.",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  registerForEvent,
  getMyRegistrations,
  getEventRegistrations,
  getTicket,
  cancelRegistration,
};
