import React from "react";
import { motion } from "framer-motion";
import { DESIGN_TOKENS, ICON_SIZES } from "../constants/design";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
  colorClass: string; // Tailwind text color class
  bgClass: string; // Tailwind bg color class
  index: number;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  colorClass,
  bgClass,
  index,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: parseFloat(DESIGN_TOKENS.animation.duration.normal) / 1000,
      delay: index * 0.1,
      ease: DESIGN_TOKENS.animation.easing.ease,
    }}
    className="rounded-lg border bg-white p-6 hover:shadow-md transition-shadow"
    style={{ boxShadow: DESIGN_TOKENS.shadows.sm }}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mb-1">{value}</p>
        <p className="text-sm text-green-600 font-medium">
          {change} dari bulan lalu
        </p>
      </div>
      <div className={`p-3 rounded-xl ${bgClass}`}>
        <Icon className={`${ICON_SIZES.md} ${colorClass}`} />
      </div>
    </div>
  </motion.div>
);
