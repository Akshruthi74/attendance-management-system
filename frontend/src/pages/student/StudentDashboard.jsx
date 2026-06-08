import "./StudentDashboard.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function StudentDashboard() {
  const [attendancePercent, setAttendancePercent] = useState(0);
  const [absentCount, setAbsentCount] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const [approvedLeaves, setApprovedLeaves] = useState(0);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const res = await axios.get(
        `http://localhost:5000/api/dashboard/student-stats/${user.studentId}`
      );

      if (res.data.success) {
        setAttendancePercent(
          res.data.attendancePercentage
        );

        setAbsentCount(
          res.data.absentCount
        );

        setTotalRecords(
          res.data.totalRecords
        );

        setApprovedLeaves(
          res.data.approvedLeaves
        );
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="student-dashboard">

      <div className="student-hero">

        <div>
          <h1>Student Dashboard</h1>
          <p>
            Attendance, Leave and Academic Overview
          </p>
        </div>

        <Link
          to="/student/attendance"
          className="hero-btn"
        >
          View Attendance
        </Link>

      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <h4>Attendance %</h4>
          <h2>{attendancePercent}%</h2>
        </div>

        <div className="stat-card">
          <h4>Total Records</h4>
          <h2>{totalRecords}</h2>
        </div>

        <div className="stat-card">
          <h4>Absent Classes</h4>
          <h2>{absentCount}</h2>
        </div>

        <div className="stat-card">
          <h4>Approved Leaves</h4>
          <h2>{approvedLeaves}</h2>
        </div>

      </div>

      <div className="dashboard-row">

        <div className="attendance-section">

          <h2>Attendance Overview</h2>

          <div
            style={{
              padding: "30px",
              textAlign: "center"
            }}
          >
            <h1>{attendancePercent}%</h1>

            <p>
              Attendance calculated from database records
            </p>
          </div>

        </div>

        <div className="side-section">

          <div className="attendance-status">

            <h2>Attendance Status</h2>

            <div className="status-box">

              <h1>{attendancePercent}%</h1>

              <p>
                Required Minimum : 75%
              </p>

              <div className="status-warning">
                {attendancePercent >= 75
                  ? "Attendance Safe"
                  : "Attendance Below Safe Limit"}
              </div>

            </div>

          </div>

          <div className="leave-summary">

            <h2>Leave Summary</h2>

            <div className="summary-row">
              <span>Approved</span>
              <strong>{approvedLeaves}</strong>
            </div>

            <div className="summary-row">
              <span>Pending</span>
              <strong>0</strong>
            </div>

            <div className="summary-row">
              <span>Rejected</span>
              <strong>0</strong>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}