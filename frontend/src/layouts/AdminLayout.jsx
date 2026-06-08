import "./AdminLayout.css";
import { Link, useLocation } from "react-router-dom";

export default function AdminLayout({ children }) {

  const location = useLocation();

  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">

        <div className="admin-logo">

          <h2>Admin Portal</h2>
          <p>Attendance System</p>

        </div>

        <nav className="admin-nav">

          <Link
            to="/admin/dashboard"
            className={
              location.pathname ===
              "/admin/dashboard"
                ? "active-link"
                : ""
            }
          >
            Dashboard
          </Link>

          <Link
            to="/admin/leave-approval"
            className={
              location.pathname ===
              "/admin/leave-approval"
                ? "active-link"
                : ""
            }
          >
            Leave Approval
          </Link>

          <Link to="/login">
            Logout
          </Link>

        </nav>

      </aside>

      <div className="admin-main">

        <header className="admin-topbar">

          <h2>Admin Panel</h2>

          <div className="admin-profile">
            A
          </div>

        </header>

        <div className="admin-content">
          {children}
        </div>

      </div>

    </div>
  );
}