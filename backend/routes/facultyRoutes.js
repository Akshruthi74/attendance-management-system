const express = require("express");

const router = express.Router();

const {
  getFacultyStats
} = require("../controllers/facultyController");

router.get(
  "/stats",
  getFacultyStats
);

module.exports = router;