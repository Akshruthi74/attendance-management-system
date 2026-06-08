import "./BulkImport.css";
import { useState } from "react";

export default function BulkImport() {

  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [summary, setSummary] = useState(null);

  const handleFileChange = (e) => {

    const selectedFile =
      e.target.files[0];

    setError("");
    setSuccess("");
    setSummary(null);

    if (!selectedFile) return;

    const extension =
      selectedFile.name
        .split(".")
        .pop()
        .toLowerCase();

    if (extension !== "csv") {

      setError(
        "Only CSV files are allowed."
      );

      return;
    }

    if (
      selectedFile.size >
      5 * 1024 * 1024
    ) {

      setError(
        "Maximum file size is 5 MB."
      );

      return;
    }

    setFile(selectedFile);
  };

  const handleImport = () => {

    if (!file) {

      setError(
        "Please select a CSV file."
      );

      return;
    }

    setSuccess(
      "CSV validated successfully."
    );

    setSummary({
      total: 58,
      imported: 54,
      rejected: 2,
      duplicate: 2,
    });
  };

  return (
    <div className="bulk-import-page">

      <div className="bulk-header">

        <div>

          <h1>
            Bulk Attendance Import
          </h1>

          <p>
            Import attendance records
            using CSV files
          </p>

        </div>

        <button className="download-btn">
          Download Sample CSV
        </button>

      </div>

      <div className="upload-card">

        <div className="upload-top">

          <div>

            <h2>
              Upload Attendance File
            </h2>

            <p>
              Required Fields:
              roll_no,
              session_id,
              status
            </p>

          </div>

        </div>

        <div className="upload-zone">

          <input
            type="file"
            accept=".csv"
            onChange={
              handleFileChange
            }
          />

          <h3>
            Drag & Drop CSV
          </h3>

          <p>
            CSV only • Max 5MB
          </p>

        </div>

        {file && (

          <div className="selected-file">

            {file.name}

          </div>

        )}

        {error && (
          <div className="error-box">
            {error}
          </div>
        )}

        {success && (
          <div className="success-box">
            {success}
          </div>
        )}

        <button
          onClick={handleImport}
          className="import-btn"
        >
          Validate & Import
        </button>

      </div>

      {summary && (

        <div className="summary-section">

          <h2>
            Import Summary
          </h2>

          <div className="summary-grid">

            <div className="summary-card">

              <h1>
                {summary.total}
              </h1>

              <p>
                Total Records
              </p>

            </div>

            <div className="summary-card success-card">

              <h1>
                {summary.imported}
              </h1>

              <p>
                Imported
              </p>

            </div>

            <div className="summary-card warning-card">

              <h1>
                {summary.rejected}
              </h1>

              <p>
                Rejected
              </p>

            </div>

            <div className="summary-card danger-card">

              <h1>
                {summary.duplicate}
              </h1>

              <p>
                Duplicates Skipped
              </p>

            </div>

          </div>

        </div>

      )}

      <div className="preview-section">

        <h2>
          CSV Format Preview
        </h2>

        <table>

          <thead>

            <tr>

              <th>
                Roll Number
              </th>

              <th>
                Session ID
              </th>

              <th>
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            <tr>
              <td>22CS001</td>
              <td>S101</td>
              <td>Present</td>
            </tr>

            <tr>
              <td>22CS002</td>
              <td>S101</td>
              <td>Absent</td>
            </tr>

            <tr>
              <td>22CS003</td>
              <td>S101</td>
              <td>Leave</td>
            </tr>

          </tbody>

        </table>

      </div>

      <div className="history-section">

        <h2>
          Recent Imports
        </h2>

        <table>

          <thead>

            <tr>

              <th>
                File
              </th>

              <th>
                Date
              </th>

              <th>
                Records
              </th>

              <th>
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td>
                attendance_june.csv
              </td>

              <td>
                05 Jun 2026
              </td>

              <td>
                58
              </td>

              <td>
                Completed
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}