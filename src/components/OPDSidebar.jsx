import React from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ClipboardList,
  CheckCircle2,
  LogOut,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const OPDSidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="w-64 min-h-screen bg-slate-900 flex flex-col p-6 border-r border-slate-800">
      {/* Branding */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <ShieldCheck className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-xl font-black text-white leading-tight">
            LaporKra!
          </h1>
          <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">
            Panel OPD
          </span>
        </div>
      </div>

      {/* Menu List */}
      <nav className="flex-1 space-y-2">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2 mb-4">
          Menu Utama
        </p>

        <Link to="/opd">
          <button
            className={`w-full flex items-center gap-3 p-3 rounded-xl  mb-2 ${window.location.pathname === "/opd" ? "bg-blue-600/10 text-blue-400 border border-blue-600/20" : "text-slate-400 hover:bg-slate-800 hover:text-white group"}`}
          >
            <ClipboardList size={18} />
            Daftar Tugas
          </button>
        </Link>

        <Link to="/opd/rapor">
          <button
            className={`w-full flex items-center gap-3 p-3 rounded-xl font-bold text-sm transition-all ${window.location.pathname === "/opd/rapor" ? "bg-blue-600/10 text-blue-400 border border-blue-600/20" : "text-slate-400 hover:bg-slate-800 hover:text-white group"}`}
          >
            <TrendingUp size={18} className="group-hover:text-blue-400" />
            Rapor Kinerja
          </button>
        </Link>
      </nav>

      {/* User Profile / Logout */}
      <div className="pt-6 border-t border-slate-800">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-red-500/10 transition-colors text-left group"
        >
          <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
            <span className="font-bold text-xs text-slate-400 group-hover:text-red-400">
              PU
            </span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white leading-none">
              Dinas PUPR
            </p>
            <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold">
              Petugas Lapangan
            </p>
          </div>
          <LogOut
            size={16}
            className="text-slate-500 group-hover:text-red-400"
          />
        </button>
      </div>
    </div>
  );
};

export default OPDSidebar;
