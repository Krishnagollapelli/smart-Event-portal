// attendanceRoutes.js
const router = require("express").Router();
const {
  scanQR,
  getEventAttendance,
} = require("../controllers/attendanceController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.post("/scan", protect, authorize("organizer", "admin"), scanQR);
router.get(
  "/event/:eventId",
  protect,
  authorize("organizer", "admin"),
  getEventAttendance,
);

module.exports = router;
