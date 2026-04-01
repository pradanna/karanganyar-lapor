import Sidebar from "./components/Sidebar";
import {
  Bell,
  SheetIcon,
  MessageCircle,
  Instagram,
  Facebook,
  Globe,
  X,
} from "lucide-react";
import Dashboard from "./page/admin/dashboard";
import { Routes, Route } from "react-router-dom";
import TicketsPage from "./page/admin/Tickets";
import { useEffect, useState } from "react";
import Analytics from "./page/admin/Analytics";
import OPDStatus from "./components/OPDStatus";
import UsersPage from "./page/admin/Users";
import ReportsPage from "./page/admin/Reports";
import InboxPage from "./page/admin/Inbox";
import LoginPage from "./page/LoginPage";
import OPDSidebar from "./components/OPDSidebar";
import OPDDashboard from "./page/opd/dashboard";
import OPDReport from "./page/opd/OPDReport";
import { notif } from "./data/notifikasi";

function App() {
  const [title, setTitle] = useState("LaporKra");
  const [desc, setDesc] = useState("");
  const [showNotif, setShowNotif] = useState(false);

  // Helper Icon Sumber untuk Notifikasi
  const getSourceIcon = (source) => {
    switch (source) {
      case "WhatsApp":
        return <MessageCircle size={14} className="text-green-600" />;
      case "Instagram":
        return <Instagram size={14} className="text-pink-600" />;
      case "Facebook":
        return <Facebook size={14} className="text-blue-600" />;
      default:
        return <Globe size={14} className="text-indigo-600" />;
    }
  };

  useEffect(() => {
    document.title = `${title} - LaporKra Admin`;
  }, [title]);

  return (
    <Routes>
      {/* 1. Halaman Login (Tanpa Sidebar) */}
      <Route path="/" element={<LoginPage />} />
      <Route
        path="/admin/*"
        element={
          <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
            {/* Konten Utama */}
            <main className="flex-1 ml-64 bg-slate-50 min-h-screen">
              {/* Header Dashboard */}
              <Sidebar />
              <header className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-slate-100 mt-8 mx-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
                  <p className="text-sm text-slate-500">{desc}</p>
                </div>

                {/* NOTIFICATION DROPDOWN */}
                <div className="relative">
                  <button
                    onClick={() => setShowNotif(!showNotif)}
                    className="p-2 relative bg-slate-100 rounded-full hover:bg-slate-200 transition"
                  >
                    <Bell size={20} className="text-slate-600" />
                    <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
                  </button>

                  {showNotif && (
                    <div className="absolute right-0 mt-4 w-80 bg-white rounded-xl shadow-xl border border-slate-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h3 className="font-bold text-slate-800 text-sm">
                          Notifikasi
                        </h3>
                        <button
                          onClick={() => setShowNotif(false)}
                          className="text-slate-400 hover:text-slate-600"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        {notif.map((notif) => (
                          <div
                            key={notif.id}
                            className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition cursor-pointer flex gap-3 ${
                              !notif.read ? "bg-blue-50/30" : ""
                            }`}
                          >
                            <div className="mt-1 w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-sm shrink-0">
                              {getSourceIcon(notif.source)}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-800">
                                {notif.user}
                              </p>
                              <p className="text-xs text-slate-600 mt-0.5 line-clamp-2 leading-relaxed">
                                {notif.message}
                              </p>
                              <p className="text-[10px] text-slate-400 mt-1 font-medium">
                                {notif.time} • {notif.source}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="p-3 text-center border-t border-slate-100 bg-slate-50">
                        <button className="text-xs font-bold text-emerald-600 hover:text-emerald-700">
                          Lihat Semua
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </header>
              <Routes>
                <Route
                  path="/"
                  element={<Dashboard setTitle={setTitle} setDesc={setDesc} />}
                />
                <Route
                  path="/dashboard"
                  element={<Dashboard setTitle={setTitle} setDesc={setDesc} />}
                />
                <Route
                  path="/tickets"
                  element={
                    <TicketsPage setTitle={setTitle} setDesc={setDesc} />
                  }
                />

                <Route
                  path="/analytics"
                  element={<Analytics setTitle={setTitle} setDesc={setDesc} />}
                />

                <Route
                  path="/inbox"
                  element={<InboxPage setTitle={setTitle} setDesc={setDesc} />}
                />

                <Route
                  path="/opd"
                  element={<OPDStatus setTitle={setTitle} setDesc={setDesc} />}
                />

                <Route
                  path="/users"
                  element={<UsersPage setTitle={setTitle} setDesc={setDesc} />}
                />
                <Route
                  path="/reports"
                  element={
                    <ReportsPage setTitle={setTitle} setDesc={setDesc} />
                  }
                />
              </Routes>
            </main>
          </div>
        }
      />

      <Route
        path="/opd/*"
        element={
          <div className="flex">
            {/* Sidebar Khusus OPD */}
            <OPDSidebar />

            <div className="flex-1 bg-slate-50 min-h-screen">
              {/* Header Khusus OPD */}
              <header className="p-8 pb-4 flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-black text-slate-800 tracking-tight">
                    Tugas Pengerjaan
                  </h1>
                  <p className="text-slate-500 text-sm">
                    Kelola dan selesaikan aduan masyarakat dari Admin.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-400 uppercase">
                      Status Koneksi
                    </p>
                    <p className="text-sm font-bold text-emerald-500 flex items-center justify-end gap-1">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                      Terhubung ke Server
                    </p>
                  </div>
                </div>
              </header>

              {/* Konten Halaman OPD */}
              <Routes>
                <Route path="/" element={<OPDDashboard />} />
                <Route path="/dashboard" element={<OPDDashboard />} />
                <Route path="/rapor" element={<OPDReport />} />
                {/* Tambahkan rute OPD lainnya di sini jika ada */}
              </Routes>
            </div>
          </div>
        }
      />
    </Routes>
  );
}

export default App;
