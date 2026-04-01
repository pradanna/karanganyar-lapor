import { Link, Navigate, useLocation } from "react-router-dom"; // 1. Import Link & useLocation
import {
  LayoutDashboard,
  MessageSquareWarning,
  BarChart3,
  Building2,
  Users,
  Settings,
  LogOut,
  SheetIcon,
  Mail,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation(); // 2. Cek kita sedang di halaman mana
  const navigate = useNavigate();
  // 3. Tambahkan properti 'path' untuk setiap menu
  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard Utama", path: "/admin" },
    { icon: Mail, label: "Kotak Masuk", path: "/admin/inbox" },
    {
      icon: MessageSquareWarning,
      label: "Keluhan Masuk",
      path: "/admin/tickets",
    }, // Contoh link ke tickets
    { icon: BarChart3, label: "Analisis AI & Tren", path: "/admin/analytics" },
    { icon: Building2, label: "Status OPD", path: "/admin/opd" },
    { icon: Users, label: "Manajemen User", path: "/admin/users" },
    { icon: SheetIcon, label: "laporan", path: "/admin/reports" },
  ];

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <aside className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 flex flex-col border-r border-slate-800 shadow-xl z-50">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <span className="font-bold text-white text-lg">K</span>
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight">LaporKra</h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-wider">
            Admin Kominfo
          </p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        <p className="px-3 text-xs font-semibold text-slate-500 uppercase mb-2">
          Menu Utama
        </p>

        {menuItems.map((item, index) => {
          // 4. Cek apakah path menu ini sama dengan URL browser saat ini
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={index}
              to={item.path} // Ganti href jadi to
              className={`
                flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group
                ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-900/20"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }
              `}
            >
              <item.icon
                size={20}
                className={
                  isActive
                    ? "text-white"
                    : "text-slate-500 group-hover:text-white"
                }
              />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bagian bawah (Footer Sidebar) tetap sama... */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/50">
        <button
          onClick={() => handleLogout()}
          className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-slate-800 transition-colors text-left group"
        >
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
            <span className="font-bold text-xs text-slate-300">AD</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Admin Utama</p>
            <p className="text-xs text-slate-500 group-hover:text-slate-400">
              admin@karanganyar.go.id
            </p>
          </div>
          <LogOut
            size={16}
            className="text-slate-500 group-hover:text-red-400 transition-colors"
          />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
