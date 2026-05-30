// qrUtils.js
const QRCode = require("qrcode");

const generateQRCode = async (data) => {
  try {
    const qrDataURL = await QRCode.toDataURL(JSON.stringify(data), {
      errorCorrectionLevel: "H",
      type: "image/png",
      quality: 0.92,
      margin: 1,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
      width: 300,
    });
    return qrDataURL;
  } catch (error) {
    throw new Error("Failed to generate QR code");
  }
};

module.exports = { generateQRCode };
