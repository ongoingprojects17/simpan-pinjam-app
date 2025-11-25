import React from "react";
import { Sidebar } from "./Sidebar";
import Navbar from "./Navbar";
import { useLocation } from "react-router-dom";

export const AppShell: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  if (isLoginPage) {
    // Jangan render Sidebar & Navbar di halaman login
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Navbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};
