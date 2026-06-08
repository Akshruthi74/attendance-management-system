import "./FacultyLayout.css";
import { Link, useLocation } from "react-router-dom";

export default function FacultyLayout({ children }) {

  const location = useLocation();

  return (
    <div className="faculty-layout">

      <aside className="faculty-sidebar">

        <div className="faculty-logo">

          <h2>Faculty Portal</h2>
          <p>Attendance System</p>

        </div>

        <nav className="faculty-nav">

          <Link
            to="/faculty/dashboard"
            className={
              location.pathname ===
              "/faculty/dashboard"
                ? "active-link"
                : ""
            }
          >
            Dashboard
          </Link>

          <Link
            to="/faculty/attendance"
            className={
              location.pathname ===
              "/faculty/attendance"
                ? "active-link"
                : ""
            }
          >
            Mark Attendance
          </Link>

          <Link
            to="/faculty/import"
            className={
              location.pathname ===
              "/faculty/import"
                ? "active-link"
                : ""
            }
          >
            Bulk Import
          </Link>

          <Link
            to="/faculty/conflict"
            className={
              location.pathname ===
              "/faculty/conflict"
                ? "active-link"
                : ""
            }
          >
            Conflict Resolution
          </Link>

          <Link to="/login">
            Logout
          </Link>

        </nav>

      </aside>

      <div className="faculty-main">

        <header className="faculty-topbar">

          <h2>Faculty Panel</h2>

          <div className="faculty-profile">
            F
          </div>

        </header>

        <div className="faculty-content">
          {children}
        </div>

      </div>

    </div>
  );
}