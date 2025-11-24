import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAppSelector } from "./../hooks/redux";

import Dashboard from "../pages/dashboard/Dashboard";
import { ProtectedRoute } from "../components/layout/ProtectedRoute";
import Login from "../pages/auth/Login";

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
          !isAuthenticated ? <Login /> : <Navigate to="/dashboard" replace />
        }
      />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Navigate to="/dashboard" replace />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/members"
        element={
          <ProtectedRoute>
            <MemberManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path="/pinjaman"
        element={
          <ProtectedRoute>
            <PinjamanManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path="/simpanan"
        element={
          <ProtectedRoute>
            <SimpananManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path="/laporan"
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
