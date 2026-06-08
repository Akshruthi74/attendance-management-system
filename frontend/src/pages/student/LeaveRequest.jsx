import { useEffect, useState } from "react";
import "./LeaveRequest.css";

export default function LeaveRequest() {
  const [formData, setFormData] = useState({
    startDate: "",
    endDate: "",
    leaveType: "",
    reason: "",
  });

  const [message, setMessage] = useState("");
  const [leaveHistory, setLeaveHistory] = useState([]);

  const fetchLeaves = async () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const response = await fetch(
        `http://localhost:5000/api/leaves/student/${user.studentId}`
      );

      const data = await response.json();

      if (data.success) {
        setLeaveHistory(data.leaves);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleReset = () => {
    setFormData({
      startDate: "",
      endDate: "",
      leaveType: "",
      reason: "",
    });

    setMessage("");
  };

  const handleSubmit = async () => {
    if (!formData.startDate) {
      alert("Start Date is required");
      return;
    }

    if (!formData.endDate) {
      alert("End Date is required");
      return;
    }

    if (!formData.reason.trim()) {
      alert("Reason is required");
      return;
    }

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    try {
      const response = await fetch(
        "http://localhost:5000/api/leaves",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            student_id:
              user.studentId,
            leave_reason:
              formData.reason,
            from_date:
              formData.startDate,
            to_date:
              formData.endDate,
          }),
        }
      );

      const data =
        await response.json();

      if (data.success) {
        setMessage(
          "Leave request submitted successfully"
        );

        setFormData({
          startDate: "",
          endDate: "",
          leaveType: "",
          reason: "",
        });

        fetchLeaves();
      } else {
        alert(
          "Failed to submit leave"
        );
      }
    } catch (error) {
      console.error(error);

      alert(
        "Server error while submitting leave"
      );
    }
  };

  return (
    <div className="leave-request-page">
      <div className="leave-request-header">
        <h1>Apply Leave</h1>

        <p>
          Submit leave requests for
          approval
        </p>
      </div>

      {message && (
        <div className="success-message">
          {message}
        </div>
      )}

      <div className="leave-form-card">
        <div className="form-group">
          <label>Start Date</label>

          <input
            type="date"
            name="startDate"
            value={
              formData.startDate
            }
            onChange={
              handleChange
            }
          />
        </div>

        <div className="form-group">
          <label>End Date</label>

          <input
            type="date"
            name="endDate"
            value={
              formData.endDate
            }
            onChange={
              handleChange
            }
          />
        </div>

        <div className="form-group">
          <label>Leave Type</label>

          <select
            name="leaveType"
            value={
              formData.leaveType
            }
            onChange={
              handleChange
            }
          >
            <option value="">
              Select Leave Type
            </option>

            <option>
              Medical Leave
            </option>

            <option>
              Personal Leave
            </option>

            <option>
              Emergency Leave
            </option>

            <option>
              On Duty
            </option>
          </select>
        </div>

        <div className="form-group full-width">
          <label>Reason</label>

          <textarea
            rows="5"
            name="reason"
            value={
              formData.reason
            }
            onChange={
              handleChange
            }
            placeholder="Enter leave reason"
          ></textarea>
        </div>

        <div className="button-group">
          <button
            className="reset-btn"
            onClick={
              handleReset
            }
          >
            Reset
          </button>

          <button
            className="submit-leave-btn"
            onClick={
              handleSubmit
            }
          >
            Submit Leave Request
          </button>
        </div>
      </div>

      <div className="recent-leaves">
        <h2>
          My Leave Requests
        </h2>

        <table>
          <thead>
            <tr>
              <th>
                Start Date
              </th>
              <th>End Date</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {leaveHistory.length >
            0 ? (
              leaveHistory.map(
                (leave) => (
                  <tr
                    key={
                      leave.id
                    }
                  >
                    <td>
                      {new Date(
                        leave.from_date
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      {new Date(
                        leave.to_date
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      {
                        leave.leave_reason
                      }
                    </td>

                    <td>
                      <span
                        className={
                          leave.status ===
                          "Approved"
                            ? "approved"
                            : leave.status ===
                              "Rejected"
                            ? "rejected"
                            : "pending"
                        }
                      >
                        {
                          leave.status
                        }
                      </span>
                    </td>
                  </tr>
                )
              )
            ) : (
              <tr>
                <td
                  colSpan="4"
                  style={{
                    textAlign:
                      "center",
                  }}
                >
                  No leave
                  requests found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}