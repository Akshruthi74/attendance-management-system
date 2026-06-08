import { useEffect, useState } from "react";
import "./LeaveApproval.css";

export default function LeaveApproval() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/leaves");
      const data = await res.json();

      if (data.success) {
        setRequests(data.leaves);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const updateStatus = async (id, status) => {
    const confirmAction = window.confirm(
      `Are you sure you want to ${status.toLowerCase()} this leave request?`
    );

    if (!confirmAction) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/leaves/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await res.json();

      if (data.success) {
        fetchLeaves();
      } else {
        alert("Failed to update status");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  const pendingCount = requests.filter(
    (r) => r.status === "Pending"
  ).length;

  const approvedCount = requests.filter(
    (r) => r.status === "Approved"
  ).length;

  const rejectedCount = requests.filter(
    (r) => r.status === "Rejected"
  ).length;

  return (
    <div className="leave-approval">
      <div className="leave-header">
        <div>
          <h1>Leave Approval</h1>
          <p>Review and manage student leave requests</p>
        </div>
      </div>

      <div className="leave-stats">
        <div className="leave-card">
          <h4>Pending Requests</h4>
          <h2>{pendingCount}</h2>
        </div>

        <div className="leave-card approved-card">
          <h4>Approved</h4>
          <h2>{approvedCount}</h2>
        </div>

        <div className="leave-card rejected-card">
          <h4>Rejected</h4>
          <h2>{rejectedCount}</h2>
        </div>
      </div>

      <div className="request-table">
        <h2>Leave Requests</h2>

        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Department</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((request) => (
              <tr key={request.id}>
                <td>{request.student_name}</td>

                <td>{request.department}</td>

                <td>
                  {new Date(
                    request.from_date
                  ).toLocaleDateString()}
                </td>

                <td>
                  {new Date(
                    request.to_date
                  ).toLocaleDateString()}
                </td>

                <td>{request.leave_reason}</td>

                <td>
                  <span
                    className={
                      request.status === "Approved"
                        ? "approved"
                        : request.status === "Rejected"
                        ? "rejected"
                        : "pending"
                    }
                  >
                    {request.status}
                  </span>
                </td>

                <td>
                  {request.status === "Pending" ? (
                    <>
                      <button
                        className="approve-btn"
                        onClick={() =>
                          updateStatus(
                            request.id,
                            "Approved"
                          )
                        }
                      >
                        Approve
                      </button>

                      <button
                        className="reject-btn"
                        onClick={() =>
                          updateStatus(
                            request.id,
                            "Rejected"
                          )
                        }
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span>Completed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}