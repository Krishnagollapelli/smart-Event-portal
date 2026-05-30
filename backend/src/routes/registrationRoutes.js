// registrationRoutes.js
const router = require("express").Router();
const {
  registerForEvent,
  getMyRegistrations,
  getEventRegistrations,
  getTicket,
  cancelRegistration,
} = require("../controllers/registrationController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.post("/", protect, registerForEvent);
router.get("/my", protect, getMyRegistrations);
router.get(
  "/event/:eventId",
  protect,
  authorize("organizer", "admin"),
  getEventRegistrations,
);
router.get("/ticket/:id", protect, getTicket);
router.put("/:id/cancel", protect, cancelRegistration);

module.exports = router;
