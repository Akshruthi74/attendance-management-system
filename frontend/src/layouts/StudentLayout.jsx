import "./StudentLayout.css";
import { Link, useLocation } from "react-router-dom";

export default function StudentLayout({ children }) {
  const location = useLocation();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const studentName =
    user?.studentName || "Student";

  return (
    <div className="student-layout">

      <aside className="student-sidebar">

        <div className="student-logo">
          <h2>Student Portal</h2>
          <p>Attendance System</p>
        </div>

        <nav className="student-nav">

          <Link
            to="/student/dashboard"
            className={
              location.pathname ===
              "/student/dashboard"
                ? "active-link"
                : ""
            }
          >
            Dashboard
          </Link>

          <Link
            to="/student/attendance"
            className={
              location.pathname ===
              "/student/attendance"
                ? "active-link"
                : ""
            }
          >
            Attendance View
          </Link>

          <Link
            to="/student/leave"
            className={
              location.pathname ===
              "/student/leave"
                ? "active-link"
                : ""
            }
          >
            Leave Request
          </Link>

          <Link to="/login">
            Logout
          </Link>

        </nav>

      </aside>

      <main className="student-main">

        <header className="student-topbar">

          <div>
            <h2>{studentName}</h2>
          </div>

          <div className="student-profile">
            {studentName.charAt(0)}
          </div>

        </header>

        <section className="student-content">
          {children}
        </section>

      </main>

    </div>
  );
}