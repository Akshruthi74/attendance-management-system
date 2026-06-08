import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

export default function AdminDashboard() {

  const [stats, setStats] = useState({
    totalStudents: 0,
    totalFaculty: 0,
    below75: 0,
    pendingLeaves: 0,
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/dashboard/admin-stats"
      );

      setStats({
        totalStudents: res.data.totalStudents,
        totalFaculty: res.data.totalFaculty,
        below75: res.data.below75,
        pendingLeaves: res.data.pendingLeaves,
      });

    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  const departments = [
    {
      name: "CSE",
      students: 420,
      attendance: "86%",
    },
    {
      name: "IT",
      students: 380,
      attendance: "82%",
    },
    {
      name: "ECE",
      students: 448,
      attendance: "79%",
    },
  ];

  const pendingLeavesData = [
    {
      student: "Arun Kumar",
      department: "CSE",
      days: 2,
    },
    {
      student: "Priya",
      department: "IT",
      days: 1,
    },
    {
      student: "Rahul",
      department: "ECE",
      days: 3,
    },
  ];

  return (
    <div className="admin-dashboard">

      <div className="admin-hero">

        <div>
          <h1>Admin Dashboard</h1>
          <p>Attendance and Leave Monitoring</p>
        </div>

        <button className="report-btn">
          Generate Report
        </button>

      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <h4>Total Students</h4>
          <h2>{stats.totalStudents}</h2>
        </div>

        <div className="stat-card">
          <h4>Total Faculty</h4>
          <h2>{stats.totalFaculty}</h2>
        </div>

        <div className="stat-card warning">
          <h4>Below 75%</h4>
          <h2>{stats.below75}</h2>
        </div>

        <div className="stat-card danger">
          <h4>Pending Leaves</h4>
          <h2>{stats.pendingLeaves}</h2>
        </div>

      </div>

      <div className="admin-grid">

        <div className="department-card">

          <h2>Department Overview</h2>

          {departments.map((department, index) => (
            <div
              key={index}
              className="department-row"
            >
              <div>
                <h4>{department.name}</h4>
                <p>{department.students} Students</p>
              </div>

              <strong>
                {department.attendance}
              </strong>
            </div>
          ))}

        </div>

        <div className="leave-card">

          <h2>Pending Leave Requests</h2>

          {pendingLeavesData.map((leave, index) => (
            <div
              key={index}
              className="leave-row"
            >
              <div>
                <h4>{leave.student}</h4>
                <p>{leave.department}</p>
              </div>

              <span>
                {leave.days} Day(s)
              </span>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}