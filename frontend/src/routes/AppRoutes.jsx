import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";

import AdminDashboard from "../pages/admin/AdminDashboard";
import LeaveApproval from "../pages/admin/LeaveApproval";

import FacultyDashboard from "../pages/faculty/FacultyDashboard";
import MarkAttendance from "../pages/faculty/MarkAttendance";
import BulkImport from "../pages/faculty/BulkImport";
import ConflictResolution from "../pages/faculty/ConflictResolution";

import StudentDashboard from "../pages/student/StudentDashboard";
import AttendanceView from "../pages/student/AttendanceView";
import LeaveRequest from "../pages/student/LeaveRequest";

import AdminLayout from "../layouts/AdminLayout";
import FacultyLayout from "../layouts/FacultyLayout";
import StudentLayout from "../layouts/StudentLayout";

export default function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      <Route
        path="/admin/dashboard"
        element={
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        }
      />

      <Route
        path="/admin/leave-approval"
        element={
          <AdminLayout>
            <LeaveApproval />
          </AdminLayout>
        }
      />

      <Route
        path="/faculty/dashboard"
        element={
          <FacultyLayout>
            <FacultyDashboard />
          </FacultyLayout>
        }
      />

      <Route
        path="/faculty/attendance"
        element={
          <FacultyLayout>
            <MarkAttendance />
          </FacultyLayout>
        }
      />

      <Route
        path="/faculty/import"
        element={
          <FacultyLayout>
            <BulkImport />
          </FacultyLayout>
        }
      />

      <Route
        path="/faculty/conflict"
        element={
          <FacultyLayout>
            <ConflictResolution />
          </FacultyLayout>
        }
      />

      <Route
        path="/student/dashboard"
        element={
          <StudentLayout>
            <StudentDashboard />
          </StudentLayout>
        }
      />

      <Route
        path="/student/attendance"
        element={
          <StudentLayout>
            <AttendanceView />
          </StudentLayout>
        }
      />

      <Route
        path="/student/leave"
        element={
          <StudentLayout>
            <LeaveRequest />
          </StudentLayout>
        }
      />

    </Routes>
  );
}