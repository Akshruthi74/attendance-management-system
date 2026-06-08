import "./ConflictResolution.css";
import { useState } from "react";

export default function ConflictResolution() {

  const [selectedAction, setSelectedAction] =
    useState("");

  const handleAction = (action) => {
    setSelectedAction(action);
  };

  return (
    <div className="conflict-page">

      <div className="conflict-header">

        <div>

          <h1>
            Attendance Conflict Resolution
          </h1>

          <p>
            Optimistic concurrency conflict detected
          </p>

        </div>

      </div>

      <div className="conflict-banner">

        <div className="banner-icon">
          !
        </div>

        <div>

          <h2>
            Version Conflict Detected
          </h2>

          <p>
            Another faculty member updated
            this attendance sheet after you
            opened it. Review changes before
            proceeding.
          </p>

        </div>

      </div>

      <div className="conflict-stats">

        <div className="stat-card">

          <h4>
            Current Version
          </h4>

          <h2>
            v4
          </h2>

        </div>

        <div className="stat-card">

          <h4>
            Latest Version
          </h4>

          <h2>
            v5
          </h2>

        </div>

        <div className="stat-card">

          <h4>
            Changed Records
          </h4>

          <h2>
            1
          </h2>

        </div>

      </div>

      <div className="compare-section">

        <div className="version-card">

          <h2>
            Your Version
          </h2>

          <table>

            <thead>

              <tr>
                <th>Student</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>Arun Kumar</td>
                <td>
                  Present
                </td>
              </tr>

              <tr className="changed-row">
                <td>Priya</td>
                <td>
                  Absent
                </td>
              </tr>

            </tbody>

          </table>

        </div>

        <div className="version-card">

          <h2>
            Latest Version
          </h2>

          <table>

            <thead>

              <tr>
                <th>Student</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>Arun Kumar</td>
                <td>
                  Present
                </td>
              </tr>

              <tr className="changed-row">
                <td>Priya</td>
                <td>
                  Present
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

      <div className="resolution-panel">

        <h2>
          Resolution Options
        </h2>

        <div className="option-grid">

          <button
            className="option-card"
            onClick={() =>
              handleAction(
                "Reload Latest"
              )
            }
          >

            <h3>
              Reload Latest
            </h3>

            <p>
              Discard your copy and
              load newest attendance.
            </p>

          </button>

          <button
            className="option-card"
            onClick={() =>
              handleAction(
                "Retry Update"
              )
            }
          >

            <h3>
              Retry Update
            </h3>

            <p>
              Attempt submission again
              using latest version.
            </p>

          </button>

          <button
            className="option-card"
            onClick={() =>
              handleAction(
                "Compare Changes"
              )
            }
          >

            <h3>
              Compare Changes
            </h3>

            <p>
              Review modified records
              before submission.
            </p>

          </button>

        </div>

        {selectedAction && (

          <div className="action-result">

            Selected Action :
            {" "}
            {selectedAction}

          </div>

        )}

      </div>

    </div>
  );
}