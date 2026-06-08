const db = require("../config/db");

// GET Attendance
const getAttendance = async (req, res) => {
  try {
    const { studentId } = req.query;

    let query = `
      SELECT *
      FROM attendance
    `;

    let values = [];

    if (studentId) {
      query += " WHERE student_id = ?";
      values.push(studentId);
    }

    query += " ORDER BY attendance_date DESC";

    const [attendance] = await db.query(
      query,
      values
    );

    res.json({
      success: true,
      attendance,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// SAVE Attendance
const saveAttendance = async (req, res) => {
  try {
    const { subject, date, students } = req.body;

    for (const student of students) {

      await db.query(
        `INSERT INTO attendance
        (student_id, faculty_id, subject, attendance_date, status)
        VALUES (?, ?, ?, ?, ?)`,
        [
          student.id,
          1,
          subject,
          date,
          student.status,
        ]
      );

    }

    res.json({
      success: true,
      message:
        "Attendance Saved Successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  getAttendance,
  saveAttendance,
};