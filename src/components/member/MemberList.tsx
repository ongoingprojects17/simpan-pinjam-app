import React from "react";
import { useAppSelector } from "../../hooks/redux";

import { DESIGN_TOKENS } from "../../constants/design";
import type { Member } from "../../redux/types";

export const MemberList: React.FC = () => {
  const members = useAppSelector((state) => state.members.members);

  return (
    <div
      className="rounded-lg border bg-white p-6"
      style={{ boxShadow: DESIGN_TOKENS.shadows.sm }}
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Daftar Anggota
      </h2>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b text-gray-600">
            <th className="py-2">Nama</th>
            <th className="py-2">NIK</th>
            <th className="py-2">Telepon</th>
            <th className="py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m: Member) => (
            <tr key={m.id} className="border-b hover:bg-gray-50">
              <td className="py-2">{m.nama}</td>
              <td className="py-2">{m.nik}</td>
              <td className="py-2">{m.telepon}</td>
              <td className="py-2">
                <span
                  className={`px-2 py-1 rounded text-sm ${
                    m.status === "active"
                      ? "bg-success-50 text-success-700"
                      : m.status === "inactive"
                      ? "bg-warning-50 text-warning-700"
                      : "bg-error-50 text-error-700"
                  }`}
                >
                  {m.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
