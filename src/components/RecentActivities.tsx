import { motion } from "framer-motion";
import { DESIGN_TOKENS } from "../constants/design";

export default function RecentActivities() {
  const activities = [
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
  ];

  return (
    <div>
      {" "}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: parseFloat(DESIGN_TOKENS.animation.duration.normal) / 1000,
          delay: 0.6,
          ease: DESIGN_TOKENS.animation.easing.ease,
        }}
        className="rounded-lg border bg-white p-6 mt-6"
        style={{ boxShadow: DESIGN_TOKENS.shadows.sm }}
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Aktivitas Terbaru
        </h2>
        <div className="space-y-4">
          {activities.map((activity, index) => (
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
}
