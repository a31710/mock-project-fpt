import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "../pages/LoginPage/LoginPage";
import ProtectedRoute from "./ProtectedRoute";
import { JobsListPage } from "../pages/JobsListPage/JobsListPage";
import { JobFormPage } from "../pages/JobFormPage/JobFormPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/jobs"
        element={
          <ProtectedRoute>
            <JobsListPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/jobs/new"
        element={
          <ProtectedRoute>
            <JobFormPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/jobs/:id"
        element={
          <ProtectedRoute>
            <JobFormPage />
          </ProtectedRoute>
        }
      />

      <Route path="/" element={<Navigate to="/jobs" replace />} />
    </Routes>
  );
}
