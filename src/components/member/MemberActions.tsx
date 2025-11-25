import React from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, FileDown } from "lucide-react";
import { DESIGN_TOKENS, ICON_SIZES } from "../../constants/design";

export const MemberActions: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      className="rounded-lg border bg-white p-6 mb-6"
      style={{ boxShadow: DESIGN_TOKENS.shadows.sm }}
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Aksi Anggota</h2>
      <div className="flex gap-4">
        <button
          onClick={() => navigate("/member/new")}
          className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-primary-50 hover:border-primary-300 transition-colors"
        >
          <UserPlus className={`${ICON_SIZES.sm} text-primary-600`} />
          <span>Tambah Anggota</span>
        </button>
        <button
          onClick={() => console.log("Export CSV")}
          className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-success-50 hover:border-success-300 transition-colors"
        >
          <FileDown className={`${ICON_SIZES.sm} text-success-600`} />
          <span>Export Data</span>
        </button>
      </div>
    </div>
  );
};
