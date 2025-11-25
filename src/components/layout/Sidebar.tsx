import { Link, useLocation } from "react-router-dom";
import { MENU_ITEMS } from "../../constants/route";
import { ICON_SIZES } from "../../constants/design";

export const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 text-slate-100">
      <div className="px-4 py-3 text-lg font-bold">Simpan Pinjam</div>
      <nav className="px-2 space-y-1">
        {MENU_ITEMS.map(({ path, label, icon: Icon }) => {
          const active = location.pathname.startsWith(path);
          return (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 rounded px-3 py-2 text-sm font-medium transition-colors
                ${
                  active
                    ? "bg-slate-800 text-white"
                    : "hover:bg-slate-800 hover:text-white"
                }`}
            >
              <Icon className={ICON_SIZES.lg} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
