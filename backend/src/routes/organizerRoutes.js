// organizerRoutes.js
const router = require("express").Router();
const {
  submitRequest,
  getMyRequests,
  getAllRequests,
  approveRequest,
  rejectRequest,
} = require("../controllers/organizerController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.post("/", protect, submitRequest);
router.get("/my", protect, getMyRequests);
router.get("/", protect, authorize("admin"), getAllRequests);
router.put("/:id/approve", protect, authorize("admin"), approveRequest);
router.put("/:id/reject", protect, authorize("admin"), rejectRequest);

module.exports = router;
