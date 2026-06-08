const express = require("express");

const router = express.Router();

const {
  getAdminStats,
  getFacultyStats,
  getStudentStats,
} = require(
  "../controllers/dashboardController"
);

// Admin Dashboard
router.get(
  "/admin-stats",
  getAdminStats
);

// Faculty Dashboard
router.get(
  "/faculty-stats",
  getFacultyStats
);

// Student Dashboard
router.get(
  "/student-stats/:studentId",
  getStudentStats
);

module.exports = router;