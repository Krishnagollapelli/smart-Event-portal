// organizerController.js
const OrganizerRequest = require("../models/OrganizerRequest");
const User = require("../models/User");
const AuditLog = require("../models/AuditLog");
const { AUDIT_ACTIONS } = require("../config/constants");

const submitRequest = async (req, res) => {
  try {
    if (req.user.role === "organizer") {
      return res
        .status(400)
        .json({ success: false, message: "You are already an organizer." });
    }

    const pending = await OrganizerRequest.findOne({
      requester: req.user._id,
      status: "pending",
    });
    if (pending) {
      return res
        .status(400)
        .json({
          success: false,
          message: "You already have a pending request.",
        });
    }

    const request = await OrganizerRequest.create({
      ...req.body,
      requester: req.user._id,
    });

    await AuditLog.create({
      action: AUDIT_ACTIONS.ORGANIZER_REQUEST_SUBMITTED,
      performedBy: req.user._id,
      details: { organizationName: req.body.organizationName },
    });

    res.status(201).json({ success: true, request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getMyRequests = async (req, res) => {
  try {
    const requests = await OrganizerRequest.find({
      requester: req.user._id,
    }).sort({ createdAt: -1 });
    res.json({ success: true, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllRequests = async (req, res) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};
    const requests = await OrganizerRequest.find(query)
      .populate("requester", "name email")
      .populate("reviewedBy", "name")
      .sort({ createdAt: -1 });
    res.json({ success: true, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const approveRequest = async (req, res) => {
  try {
    const request = await OrganizerRequest.findById(req.params.id).populate(
      "requester",
    );
    if (!request)
      return res
        .status(404)
        .json({ success: false, message: "Request not found." });
    if (request.status !== "pending") {
      return res
        .status(400)
        .json({ success: false, message: "Request already processed." });
    }

    request.status = "approved";
    request.reviewedBy = req.user._id;
    request.reviewedAt = new Date();
    request.reviewNote = req.body.reviewNote || "";
    await request.save();

    await User.findByIdAndUpdate(request.requester._id, { role: "organizer" });

    await AuditLog.create({
      action: AUDIT_ACTIONS.ORGANIZER_REQUEST_APPROVED,
      performedBy: req.user._id,
      targetUser: request.requester._id,
      details: { organizationName: request.organizationName },
    });

    res.json({
      success: true,
      message: "Request approved. User is now an organizer.",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const rejectRequest = async (req, res) => {
  try {
    const request = await OrganizerRequest.findById(req.params.id);
    if (!request)
      return res
        .status(404)
        .json({ success: false, message: "Request not found." });
    if (request.status !== "pending") {
      return res
        .status(400)
        .json({ success: false, message: "Request already processed." });
    }

    request.status = "rejected";
    request.reviewedBy = req.user._id;
    request.reviewedAt = new Date();
    request.reviewNote = req.body.reviewNote || "";
    await request.save();

    await AuditLog.create({
      action: AUDIT_ACTIONS.ORGANIZER_REQUEST_REJECTED,
      performedBy: req.user._id,
      targetUser: request.requester,
      details: { reviewNote: request.reviewNote },
    });

    res.json({ success: true, message: "Request rejected." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  submitRequest,
  getMyRequests,
  getAllRequests,
  approveRequest,
  rejectRequest,
};
