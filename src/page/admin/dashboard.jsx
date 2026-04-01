// src/pages/Dashboard.jsx
import React, { useEffect } from "react";
import StatsCard from "../../components/StatsCard"; // Mundur satu folder ke components
import { Bell } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  stats,
  recentTickets,
  categoryStats,
  sourceStats,
} from "../../data/dashboard";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Dashboard = ({ setTitle, setDesc }) => {
  // Helper warna status dipindah ke sini karena dipakai di tabel ini
  const navigate = useNavigate();

  useEffect(() => {
    setTitle("Dashboard Utama");
    setDesc(
      "Overview kinerja penanganan keluhan Karanganyar secara real-time.",
    );
  }, [setTitle, setDesc]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Process":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Done":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-8">
      {/* 1. Area Kartu Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        {stats.map((item, index) => {
          // Tentukan status filter berdasarkan judul kartu
          let filterStatus = "";
          if (
            item.title.toLowerCase().includes("baru") ||
            item.title.toLowerCase().includes("belum")
          )
            filterStatus = "Pending";
          if (
            item.title.toLowerCase().includes("sedang") ||
            item.title.toLowerCase().includes("dikirim")
          )
            filterStatus = "Process";
          if (item.title.toLowerCase().includes("selesai"))
            filterStatus = "Done";

          return (
            <Link
              key={index}
              to="/admin/tickets"
              state={{ autoFilterStatus: filterStatus }} // <-- KIRIM STATE DISINI
              className="block transition-transform hover:scale-[1.02]"
            >
              <StatsCard
                title={item.title}
                value={item.value}
                trend={item.trend}
                trendUp={item.trendUp}
                icon={item.icon}
                color={item.color}
              />
            </Link>
          );
        })}
      </div>

      {/* --- AREA GRAFIK BARU --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Grafik 1: Kategori (Bar Chart) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-lg text-slate-800 mb-4">
            Tren Kategori Keluhan
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip cursor={{ fill: "transparent" }} />
                <Bar
                  dataKey="value"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                  barSize={40}
                  style={{ cursor: "pointer" }} // Agar kursor berubah saat hover
                  onClick={(data) => {
                    // data.name adalah "Infrastruktur", "Kesehatan", dll sesuai categoryStats
                    navigate("/admin/tickets", {
                      state: { autoFilterCategory: data.name },
                    });
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grafik 2: Sumber (Pie/Donut Chart) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-lg text-slate-800 mb-4">
            Sumber Laporan Masuk
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  style={{ cursor: "pointer" }}
                  onClick={(data) => {
                    // data.payload.name adalah "WhatsApp", "Instagram", dll sesuai sourceStats
                    navigate("/admin/tickets", {
                      state: { autoFilterSource: data.payload.name },
                    });
                  }}
                >
                  {sourceStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* --- END AREA GRAFIK --- */}

      {/* 3. Area Tabel Ringkasan */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-lg text-slate-800">
            Keluhan Terbaru Masuk
          </h3>
          <button
            onClick={() => navigate("/admin/tickets")}
            lassName="text-sm text-emerald-600 font-medium hover:underline"
          >
            Lihat Semua
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold tracking-wider">
              <tr>
                <th className="px-6 py-4">ID Tiket</th>
                <th className="px-6 py-4">Pelapor</th>
                <th className="px-6 py-4">Masalah</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentTickets.map((ticket, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-50 transition duration-150"
                >
                  <td className="px-6 py-4 text-sm font-medium text-slate-700">
                    {ticket.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {ticket.user}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-800 font-medium">
                    {ticket.problem}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(ticket.status)}`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {ticket.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
