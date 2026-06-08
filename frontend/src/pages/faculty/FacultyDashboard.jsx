import "./FacultyDashboard.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function FacultyDashboard() {

  const [stats, setStats] = useState({
    totalStudents: 0,
    below75: 0,
    pendingLeaves: 0,
    todaysClasses: 0,
    attendanceSubmitted: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/dashboard/faculty-stats"
      );

      if (res.data.success) {
        setStats(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const classes = [
    {
      subject: "Database Systems",
      department: "CSE",
      semester: "V",
      time: "09:00 AM",
      status: "Submitted",
    },
    {
      subject: "Operating Systems",
      department: "CSE",
      semester: "V",
      time: "11:00 AM",
      status: "Pending",
    },
    {
      subject: "Computer Networks",
      department: "IT",
      semester: "V",
      time: "02:00 PM",
      status: "Submitted",
    },
  ];

  const lowAttendance = [
    {
      name: "Arun Kumar",
      percentage: "68%",
    },
    {
      name: "Priya",
      percentage: "71%",
    },
    {
      name: "Rahul",
      percentage: "63%",
    },
  ];

  return (
    <div className="faculty-dashboard">

      <div className="faculty-hero">

        <div>
          <h1>Faculty Dashboard</h1>
          <p>Attendance & Leave Management</p>
        </div>

        <button className="session-btn">
          Start Session
        </button>

      </div>

      <div className="faculty-cards">

        <div className="faculty-card">
          <h3>Today's Classes</h3>
          <h2>{stats.todaysClasses}</h2>
        </div>

        <div className="faculty-card">
          <h3>Attendance Submitted</h3>
          <h2>{stats.attendanceSubmitted}</h2>
        </div>

        <div className="faculty-card">
          <h3>Pending Leaves</h3>
          <h2>{stats.pendingLeaves}</h2>
        </div>

        <div className="faculty-card">
          <h3>Total Students</h3>
          <h2>{stats.totalStudents}</h2>
        </div>

      </div>

      <div className="action-grid">

        <Link
          to="/faculty/attendance"
          className="action-card"
        >
          Mark Attendance
        </Link>

        <Link
          to="/faculty/import"
          className="action-card"
        >
          Bulk Import
        </Link>

        <Link
          to="/faculty/conflict"
          className="action-card"
        >
          Resolve Conflicts
        </Link>

      </div>

      <div className="dashboard-grid">

        <div className="faculty-table">

          <h2>Today's Classes</h2>

          <table>

            <thead>
              <tr>
                <th>Subject</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {classes.map((item, index) => (
                <tr key={index}>
                  <td>{item.subject}</td>
                  <td>{item.department}</td>
                  <td>{item.semester}</td>
                  <td>{item.time}</td>
                  <td>
                    <span
                      className={
                        item.status === "Submitted"
                          ? "completed"
                          : "pending"
                      }
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

        <div className="warning-card">

          <h2>
            Below 75% Attendance ({stats.below75})
          </h2>

          {lowAttendance.map((student, index) => (
            <div
              key={index}
              className="student-warning"
            >
              <span>{student.name}</span>
              <strong>{student.percentage}</strong>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}