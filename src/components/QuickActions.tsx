import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, TrendingUp, Wallet, Calendar } from "lucide-react";
import { DESIGN_TOKENS, ICON_SIZES } from "../constants/design";

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div>
      {" "}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: parseFloat(DESIGN_TOKENS.animation.duration.normal) / 1000,
          delay: 0.4,
          ease: DESIGN_TOKENS.animation.easing.ease,
        }}
        className="rounded-lg border bg-white p-6"
        style={{ boxShadow: DESIGN_TOKENS.shadows.sm }}
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => navigate("/members")}
            className="p-4 text-left border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
          >
            <Users className={`${ICON_SIZES.lg} text-primary-600 mb-2`} />
            <p className="font-medium text-gray-900">Kelola Anggota</p>
            <p className="text-sm text-gray-600">Tambah/edit anggota</p>
          </button>
          <button
            onClick={() => navigate("/pinjaman")}
            className="p-4 text-left border border-gray-200 rounded-lg hover:border-success-300 hover:bg-success-50 transition-colors"
          >
            <TrendingUp className={`${ICON_SIZES.lg} text-success-600 mb-2`} />
            <p className="font-medium text-gray-900">Pinjaman</p>
            <p className="text-sm text-gray-600">Kelola pinjaman</p>
          </button>
          <button
            onClick={() => navigate("/simpanan")}
            className="p-4 text-left border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors"
          >
            <Wallet className={`${ICON_SIZES.lg} text-purple-600 mb-2`} />
            <p className="font-medium text-gray-900">Simpanan</p>
            <p className="text-sm text-gray-600">Setor/penarikan</p>
          </button>
          <button
            onClick={() => navigate("/laporan")}
            className="p-4 text-left border border-gray-200 rounded-lg hover:border-warning-300 hover:bg-warning-50 transition-colors"
          >
            <Calendar className={`${ICON_SIZES.lg} text-warning-600 mb-2`} />
            <p className="font-medium text-gray-900">Laporan</p>
            <p className="text-sm text-gray-600">Lihat laporan</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
