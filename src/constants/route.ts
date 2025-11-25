import {
  HomeIcon,
  UsersIcon,
  CreditCardIcon,
  BanknoteIcon,
  FileTextIcon,
  ShieldIcon,
} from "lucide-react";

// Definisi route utama aplikasi
export const APP_ROUTES = {
  dashboard: "/dashboard",
  members: "/members",
  pinjaman: "/pinjaman",
  simpanan: "/simpanan",
  laporan: "/laporan",
  admin: "/admin",
  login: "/login",
} as const;

// Menu items untuk Sidebar
export const MENU_ITEMS = [
  { path: APP_ROUTES.dashboard, label: "Dashboard", icon: HomeIcon },
  { path: APP_ROUTES.members, label: "Member", icon: UsersIcon },
  { path: APP_ROUTES.pinjaman, label: "Pinjaman", icon: CreditCardIcon },
  { path: APP_ROUTES.simpanan, label: "Simpanan", icon: BanknoteIcon },
  { path: APP_ROUTES.laporan, label: "Laporan", icon: FileTextIcon },
  { path: APP_ROUTES.admin, label: "Admin", icon: ShieldIcon },
];
