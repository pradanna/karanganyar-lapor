import Sidebar from "./components/Sidebar";
import { Bell, SheetIcon } from "lucide-react";
import Dashboard from "./page/admin/dashboard";
import { Routes, Route } from "react-router-dom";
import TicketsPage from "./page/admin/Tickets";
import { useEffect, useState } from "react";
import Analytics from "./page/admin/Analytics";
import OPDStatus from "./components/OPDStatus";
import UsersPage from "./page/admin/Users";
import ReportsPage from "./page/admin/Reports";
import LoginPage from "./page/LoginPage";
import OPDSidebar from "./components/OPDSidebar";
import OPDDashboard from "./page/opd/dashboard";
import OPDReport from "./page/opd/OPDReport";

function App() {
  const [title, setTitle] = useState("LaporKra");
  const [desc, setDesc] = useState("");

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
                <button className="p-2 relative bg-slate-100 rounded-full hover:bg-slate-200 transition">
                  <Bell size={20} className="text-slate-600" />
                  <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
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
