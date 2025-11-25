import React from "react";

import { Users, TrendingUp, Wallet, DollarSign } from "lucide-react";
import { StatCard } from "../../components/StatCard";
import QuickActions from "../../components/QuickActions";
import RecentActivities from "../../components/RecentActivities";

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: "Total Anggota",
      value: "1.248",
      change: "+12%",
      icon: Users,
      colorClass: "text-primary-600",
      bgClass: "bg-primary-50",
    },
    {
      title: "Pinjaman Aktif",
      value: "Rp 2.4M",
      change: "+8%",
      icon: TrendingUp,
      colorClass: "text-success-600",
      bgClass: "bg-success-50",
    },
    {
      title: "Simpanan",
      value: "Rp 3.2M",
      change: "+15%",
      icon: Wallet,
      colorClass: "text-purple-600",
      bgClass: "bg-purple-50",
    },
    {
      title: "Pendapatan Bulan Ini",
      value: "Rp 48Jt",
      change: "+22%",
      icon: DollarSign,
      colorClass: "text-warning-600",
      bgClass: "bg-warning-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Recent Activity */}
      <RecentActivities />
    </div>
  );
};

export default Dashboard;
