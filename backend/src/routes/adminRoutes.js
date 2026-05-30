// adminRoutes.js
const router = require("express").Router();
const {
  getUsers,
  updateUser,
  deleteUser,
  getAuditLogs,
  getAdminAnalytics,
} = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.use(protect, authorize("admin"));

router.get("/users", getUsers);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);
router.get("/audit-logs", getAuditLogs);
router.get("/analytics", getAdminAnalytics);

module.exports = router;
