// tokenUtils.js
const crypto = require("crypto");

const generateSecureToken = (length = 32) => {
  return crypto.randomBytes(length).toString("hex");
};

const generateTicketId = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `TKT-${timestamp}-${random}`;
};

module.exports = { generateSecureToken, generateTicketId };
