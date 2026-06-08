const db = require("../config/db");

const getFacultyStats = async (req, res) => {
  try {

    const [students] = await db.query(
      "SELECT COUNT(*) AS totalStudents FROM students"
    );

    const [below75] = await db.query(
      "SELECT COUNT(*) AS totalBelow75 FROM students WHERE attendance_percentage < 75"
    );

    const [pendingLeaves] = await db.query(
      "SELECT COUNT(*) AS totalPending FROM leave_requests"
    );

    res.json({
      success: true,
      totalStudents: students[0].totalStudents,
      below75: below75[0].totalBelow75,
      pendingLeaves: pendingLeaves[0].totalPending,
      todaysClasses: 3,
      attendanceSubmitted: 2
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};

module.exports = {
  getFacultyStats
};