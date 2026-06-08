const db = require("../config/db");

exports.getStudents = async (req, res) => {
  try {
    const [students] = await db.query(`
      SELECT
        id,
        register_no,
        student_name,
        semester
      FROM students
      ORDER BY student_name
    `);

    res.json({
      success: true,
      students,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch students",
    });
  }
};