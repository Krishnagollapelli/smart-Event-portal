// Registration.js
const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    participant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    ticketId: {
      type: String,
      unique: true,
      required: true,
    },
    qrToken: {
      type: String,
      required: true,
      select: false,
    },
    qrCodeData: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["active", "cancelled", "checked_in"],
      default: "active",
    },
    attendanceStatus: {
      type: String,
      enum: ["absent", "present"],
      default: "absent",
    },
    checkInTime: {
      type: Date,
    },
    registrationDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

// Prevent duplicate registrations
registrationSchema.index({ participant: 1, event: 1 }, { unique: true });

module.exports = mongoose.model("Registration", registrationSchema);
