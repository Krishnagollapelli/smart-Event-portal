// analyticsRoutes.js
const router = require("express").Router();
const {
  getRegistrationAnalytics,
  getAttendanceAnalytics,
  exportEventCSV,
} = require("../controllers/analyticsController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.use(protect, authorize("organizer", "admin"));

router.get("/registrations", getRegistrationAnalytics);
router.get("/attendance", getAttendanceAnalytics);
router.get("/export/:eventId", exportEventCSV);

module.exports = router;
