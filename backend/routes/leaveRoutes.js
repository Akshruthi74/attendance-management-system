const express = require("express");
const router = express.Router();

const {
  getLeaves,
  getStudentLeaves,
  createLeave,
  updateLeaveStatus,
} = require(
  "../controllers/leaveController"
);

// Admin
router.get("/", getLeaves);

// Student specific
router.get(
  "/student/:studentId",
  getStudentLeaves
);

// Create leave
router.post("/", createLeave);

// Approve / Reject
router.put(
  "/:id",
  updateLeaveStatus
);

module.exports = router;