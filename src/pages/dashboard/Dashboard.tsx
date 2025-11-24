import React from "react";

import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  TrendingUp,
  Wallet,
  LogOut,
  Calendar,
  DollarSign,
} from "lucide-react";
import { useToast } from "../../components/common/ToastProvider";
import { logoutStart, logoutSuccess } from "../../redux/slices/authSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const { showSuccess, showError } = useToast();

  const handleLogout = async () => {
    dispatch(logoutStart());

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      dispatch(logoutSuccess());
      showSuccess("Logout berhasil!");
      navigate("/login", { replace: true });
    } catch (error) {
      showError("Logout gagal");
    }
  };

  // Stats data
  const stats = [
    {
      title: "Total Anggota",
      value: "1.248",
      change: "+12%",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Pinjaman Aktif",
      value: "Rp 2.4M",
      change: "+8%",
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Simpanan",
      value: "Rp 3.2M",
      change: "+15%",
      icon: Wallet,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Pendapatan Bulan Ini",
      value: "Rp 48Jt",
      change: "+22%",
      icon: DollarSign,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Selamat datang kembali, {user?.name}!
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="font-medium text-gray-900">{user?.name}</p>
            <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
          </div>

          <button
            onClick={handleLogout}
            className="btn-secondary flex items-center space-x-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card p-6 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-green-600 font-medium">
                  {stat.change} dari bulan lalu
                </p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="card p-6"
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => navigate("/members")}
            className="p-4 text-left border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors duration-200"
          >
            <Users className="w-8 h-8 text-primary-600 mb-2" />
            <p className="font-medium text-gray-900">Kelola Anggota</p>
            <p className="text-sm text-gray-600">Tambah/edit anggota</p>
          </button>

          <button
            onClick={() => navigate("/pinjaman")}
            className="p-4 text-left border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors duration-200"
          >
            <TrendingUp className="w-8 h-8 text-green-600 mb-2" />
            <p className="font-medium text-gray-900">Pinjaman</p>
            <p className="text-sm text-gray-600">Kelola pinjaman</p>
          </button>

          <button
            onClick={() => navigate("/simpanan")}
            className="p-4 text-left border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors duration-200"
          >
            <Wallet className="w-8 h-8 text-purple-600 mb-2" />
            <p className="font-medium text-gray-900">Simpanan</p>
            <p className="text-sm text-gray-600">Setor/penarikan</p>
          </button>

          <button
            onClick={() => navigate("/laporan")}
            className="p-4 text-left border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors duration-200"
          >
            <Calendar className="w-8 h-8 text-orange-600 mb-2" />
            <p className="font-medium text-gray-900">Laporan</p>
            <p className="text-sm text-gray-600">Lihat laporan</p>
          </button>
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="card p-6 mt-6"
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Aktivitas Terbaru
        </h2>

        <div className="space-y-4">
          {[
            {
              action: "Pinjaman disetujui",
              user: "Budi Santoso",
              amount: "Rp 5.000.000",
              time: "2 jam lalu",
            },
            {
              action: "Setoran simpanan",
              user: "Siti Rahayu",
              amount: "Rp 500.000",
              time: "4 jam lalu",
            },
            {
              action: "Angsuran dibayar",
              user: "Ahmad Wijaya",
              amount: "Rp 450.000",
              time: "6 jam lalu",
            },
            {
              action: "Anggota baru",
              user: "Dewi Lestari",
              amount: "-",
              time: "1 hari lalu",
            },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div>
                <p className="font-medium text-gray-900">{activity.action}</p>
                <p className="text-sm text-gray-600">{activity.user}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">{activity.amount}</p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
