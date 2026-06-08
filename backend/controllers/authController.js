const db = require("../config/db");

const login = async (req, res) => {
  try {

    const { username, password, role } = req.body;

    const [rows] = await db.execute(
      "SELECT * FROM users WHERE username = ? AND role = ?",
      [username, role]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    const user = rows[0];

    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    let userData = {
      id: user.id,
      username: user.username,
      role: user.role,
    };

    // Student Login
    if (user.role === "student") {

      const [studentRows] = await db.execute(
        "SELECT * FROM students WHERE user_id = ?",
        [user.id]
      );

      if (studentRows.length > 0) {

        const student = studentRows[0];

        userData = {
          ...userData,
          studentId: student.id,
          studentName: student.student_name,
          registerNo: student.register_no,
          department: student.department,
          semester: student.semester,
        };
      }
    }

    // Faculty Login
    if (user.role === "faculty") {

      const [facultyRows] = await db.execute(
        "SELECT * FROM faculty WHERE user_id = ?",
        [user.id]
      );

      if (facultyRows.length > 0) {

        const faculty = facultyRows[0];

        userData = {
          ...userData,
          facultyId: faculty.id,
          facultyName: faculty.faculty_name,
          facultyCode: faculty.faculty_id,
          department: faculty.department,
        };
      }
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: userData,
    });

  }
  catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

module.exports = {
  login,
};