import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAppSelector } from "./../hooks/redux";

import Dashboard from "../pages/dashboard/Dashboard";
import { ProtectedRoute } from "../components/layout/ProtectedRoute";
import Login from "../pages/auth/Login";
import { APP_ROUTES } from "../constants/route";
import Member from "../pages/member/Member";

// Placeholder components untuk halaman lainnya
const MemberManagement = () => (
  <div className="p-6">Member Management - Coming Soon</div>
);
const PinjamanManagement = () => (
  <div className="p-6">Pinjaman Management - Coming Soon</div>
);
const SimpananManagement = () => (
  <div className="p-6">Simpanan Management - Coming Soon</div>
);
const Laporan = () => <div className="p-6">Laporan - Coming Soon</div>;

const AppRoutes: React.FC = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/login"
        element={
          !isAuthenticated ? (
            <Login />
          ) : (
            <Navigate to={APP_ROUTES.dashboard} replace />
          )
        }
      />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Navigate to={APP_ROUTES.dashboard} replace />
          </ProtectedRoute>
        }
      />

      <Route
        path={APP_ROUTES.dashboard}
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path={APP_ROUTES.members}
        element={
          <ProtectedRoute>
            <Member />
          </ProtectedRoute>
        }
      />

      <Route
        path={APP_ROUTES.pinjaman}
        element={
          <ProtectedRoute>
            <PinjamanManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path={APP_ROUTES.simpanan}
        element={
          <ProtectedRoute>
            <SimpananManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path={APP_ROUTES.laporan}
        element={
          <ProtectedRoute>
            <Laporan />
          </ProtectedRoute>
        }
      />

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
