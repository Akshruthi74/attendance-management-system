const db = require("../config/db");

// Get all leave requests (Admin)
const getLeaves = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        lr.*,
        s.student_name,
        s.department
      FROM leave_requests lr
      JOIN students s
      ON lr.student_id = s.id
      ORDER BY lr.id DESC
    `);

    res.json({
      success: true,
      leaves: rows,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Error fetching leaves",
    });
  }
};

// Get leaves for one student
const getStudentLeaves = async (
  req,
  res
) => {
  try {
    const { studentId } = req.params;

    const [rows] = await db.query(
      `
      SELECT *
      FROM leave_requests
      WHERE student_id = ?
      ORDER BY id DESC
      `,
      [studentId]
    );

    res.json({
      success: true,
      leaves: rows,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Error fetching student leaves",
    });
  }
};

// Create leave request
const createLeave = async (
  req,
  res
) => {
  try {
    const {
      student_id,
      leave_reason,
      from_date,
      to_date,
    } = req.body;

    await db.query(
      `
      INSERT INTO leave_requests
      (
        student_id,
        leave_reason,
        from_date,
        to_date
      )
      VALUES (?, ?, ?, ?)
      `,
      [
        student_id,
        leave_reason,
        from_date,
        to_date,
      ]
    );

    res.json({
      success: true,
      message:
        "Leave request submitted",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to submit leave",
    });
  }
};

// Update leave status
const updateLeaveStatus =
  async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      await db.query(
        `
        UPDATE leave_requests
        SET status = ?
        WHERE id = ?
        `,
        [status, id]
      );

      res.json({
        success: true,
        message: "Leave updated",
      });

    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to update leave",
      });
    }
  };

module.exports = {
  getLeaves,
  getStudentLeaves,
  createLeave,
  updateLeaveStatus,
};