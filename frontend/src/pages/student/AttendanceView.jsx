import { useEffect, useState } from "react";
import axios from "axios";
import "./AttendanceView.css";

export default function AttendanceView() {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const res = await axios.get(
        `http://localhost:5000/api/attendance?studentId=${user.studentId}`
      );

      setAttendance(res.data.attendance);
    } catch (error) {
      console.error("Attendance fetch error:", error);
    }
  };

  const presentCount = attendance.filter(
    (item) => item.status === "Present"
  ).length;

  const absentCount = attendance.filter(
    (item) => item.status === "Absent"
  ).length;

  const attendancePercent =
    attendance.length > 0
      ? Math.round(
          (presentCount / attendance.length) * 100
        )
      : 0;

  return (
    <div className="attendance-page">
      <div className="attendance-header">
        <div>
          <h1>Attendance Record</h1>
          <p>Student Attendance Data</p>
        </div>
      </div>

      <div className="attendance-cards">
        <div className="card">
          <h4>Attendance %</h4>
          <h2>{attendancePercent}%</h2>
        </div>

        <div className="card">
          <h4>Present</h4>
          <h2>{presentCount}</h2>
        </div>

        <div className="card">
          <h4>Absent</h4>
          <h2>{absentCount}</h2>
        </div>

        <div className="card">
          <h4>Total Records</h4>
          <h2>{attendance.length}</h2>
        </div>
      </div>

      <div className="attendance-table-container">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Subject</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {attendance.length > 0 ? (
              attendance.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.subject}</td>
                  <td>
                    {new Date(
                      item.attendance_date
                    ).toLocaleDateString()}
                  </td>
                  <td>
                    <span
                      className={
                        item.status === "Present"
                          ? "present"
                          : "absent"
                      }
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">
                  No attendance records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}