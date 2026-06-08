import React, { useState, useEffect } from "react";
import axios from "axios";
import "./MarkAttendance.css";

const MarkAttendance = () => {
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState("");
  const [date, setDate] = useState("");
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/students"
      );

      const formattedStudents =
        response.data.students.map((student) => ({
          id: student.id,
          rollNo: student.register_no,
          name: student.student_name,
          semester: student.semester,
          status: "Present",
        }));

      setStudents(formattedStudents);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = (id, value) => {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, status: value }
          : student
      )
    );
  };

  const handleSubmit = async () => {
    if (!subject) {
      alert("Please select subject");
      return;
    }

    if (!semester) {
      alert("Please select semester");
      return;
    }

    if (!date) {
      alert("Please select date");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/attendance",
        {
          subject,
          date,
          students,
        }
      );

      if (response.data.success) {
        setMessage("Attendance submitted successfully");
      }
    } catch (error) {
      console.log(error);
      alert("Failed to save attendance");
    }
  };

  const handleReset = () => {
    setSubject("");
    setSemester("");
    setDate("");
    setMessage("");
    fetchStudents();
  };

  const filteredStudents = semester
    ? students.filter(
        (student) =>
          String(student.semester) ===
          semester.replace("Semester ", "")
      )
    : students;

  const presentCount = filteredStudents.filter(
    (s) => s.status === "Present"
  ).length;

  const absentCount = filteredStudents.filter(
    (s) => s.status === "Absent"
  ).length;

  const leaveCount = filteredStudents.filter(
    (s) => s.status === "Leave"
  ).length;

  return (
    <div className="attendance-page">
      <div className="attendance-header">
        <div>
          <h1>Mark Attendance</h1>
          <p>Manage and submit attendance records</p>
        </div>

        <div className="header-buttons">
          <button
            className="reset-btn"
            onClick={handleReset}
          >
            Reset
          </button>

          <button
            className="submit-btn"
            onClick={handleSubmit}
          >
            Submit Attendance
          </button>
        </div>
      </div>

      {message && (
        <div className="success-box">
          {message}
        </div>
      )}

      <div className="session-card">
        <div>
          <label>Subject</label>

          <select
            value={subject}
            onChange={(e) =>
              setSubject(e.target.value)
            }
          >
            <option value="">
              Select Subject
            </option>

            <option>
              Database Management System
            </option>

            <option>
              Operating Systems
            </option>

            <option>
              Computer Networks
            </option>

            <option>
              Software Engineering
            </option>

            <option>
              Artificial Intelligence
            </option>
          </select>
        </div>

        <div>
          <label>Date</label>

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
          />
        </div>

        <div>
          <label>Semester</label>

          <select
            value={semester}
            onChange={(e) =>
              setSemester(e.target.value)
            }
          >
            <option value="">
              Select Semester
            </option>

            <option>Semester 1</option>
            <option>Semester 2</option>
            <option>Semester 3</option>
            <option>Semester 4</option>
            <option>Semester 5</option>
            <option>Semester 6</option>
            <option>Semester 7</option>
            <option>Semester 8</option>
          </select>
        </div>
      </div>

      <div className="attendance-table-card">
        <table>
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.rollNo}</td>

                <td>{student.name}</td>

                <td>
                  <select
                    value={student.status}
                    onChange={(e) =>
                      updateStatus(
                        student.id,
                        e.target.value
                      )
                    }
                  >
                    <option>Present</option>
                    <option>Absent</option>
                    <option>Leave</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="summary-cards">
        <div className="summary-box">
          <h3>Present</h3>
          <span>{presentCount}</span>
        </div>

        <div className="summary-box">
          <h3>Absent</h3>
          <span>{absentCount}</span>
        </div>

        <div className="summary-box">
          <h3>Leave</h3>
          <span>{leaveCount}</span>
        </div>
      </div>
    </div>
  );
};

export default MarkAttendance;