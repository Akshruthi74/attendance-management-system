const db = require("../config/db");

// ================= ADMIN DASHBOARD =================

const getAdminStats = async (req, res) => {
  try {
    const [students] = await db.query(
      "SELECT COUNT(*) AS totalStudents FROM students"
    );

    const [faculty] = await db.query(
      "SELECT COUNT(*) AS totalFaculty FROM faculty"
    );

    const [pendingLeaves] = await db.query(`
      SELECT COUNT(*) AS totalPending
      FROM leave_requests
      WHERE status='Pending'
    `);

    const [attendanceRows] = await db.query(`
      SELECT
        student_id,
        ROUND(
          SUM(
            CASE
              WHEN status='Present' THEN 1
              ELSE 0
            END
          ) * 100 / COUNT(*)
        ) AS percentage
      FROM attendance
      GROUP BY student_id
    `);

    const below75 = attendanceRows.filter(
      (student) => Number(student.percentage) < 75
    ).length;

    res.json({
      success: true,
      totalStudents: students[0].totalStudents,
      totalFaculty: faculty[0].totalFaculty,
      pendingLeaves: pendingLeaves[0].totalPending,
      below75,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= FACULTY DASHBOARD =================

const getFacultyStats = async (req, res) => {
  try {

    const [students] = await db.query(`
      SELECT COUNT(*) AS totalStudents
      FROM students
    `);

    const [pendingLeaves] = await db.query(`
      SELECT COUNT(*) AS totalPending
      FROM leave_requests
      WHERE status='Pending'
    `);

    const [attendance] = await db.query(`
      SELECT COUNT(*) AS totalAttendance
      FROM attendance
    `);

    const [below75Rows] = await db.query(`
      SELECT
        student_id,
        ROUND(
          SUM(
            CASE
              WHEN status='Present' THEN 1
              ELSE 0
            END
          ) * 100 / COUNT(*)
        ) AS percentage
      FROM attendance
      GROUP BY student_id
    `);

    const below75 = below75Rows.filter(
      (student) => Number(student.percentage) < 75
    ).length;

    res.json({
      success: true,
      totalStudents: students[0].totalStudents,
      pendingLeaves: pendingLeaves[0].totalPending,
      attendanceSubmitted: attendance[0].totalAttendance,
      below75,
      todaysClasses: 0,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ================= STUDENT DASHBOARD =================

const getStudentStats = async (req, res) => {
  try {

    const { studentId } = req.params;

    const [attendance] = await db.query(
      `
      SELECT status
      FROM attendance
      WHERE student_id = ?
      `,
      [studentId]
    );

    const totalRecords = attendance.length;

    const presentCount = attendance.filter(
      (a) => a.status === "Present"
    ).length;

    const absentCount = attendance.filter(
      (a) => a.status === "Absent"
    ).length;

    const attendancePercentage =
      totalRecords > 0
        ? Math.round(
            (presentCount / totalRecords) * 100
          )
        : 0;

    const [approvedLeaves] = await db.query(
      `
      SELECT COUNT(*) AS total
      FROM leave_requests
      WHERE student_id = ?
      AND status='Approved'
      `,
      [studentId]
    );

    res.json({
      success: true,
      attendancePercentage,
      totalRecords,
      absentCount,
      approvedLeaves: approvedLeaves[0].total,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

module.exports = {
  getAdminStats,
  getFacultyStats,
  getStudentStats,
};