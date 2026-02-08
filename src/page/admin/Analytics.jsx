import React, { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { trendData, categoryRank, trendingIssues } from "../../data/analytics";
import {
  BrainCircuit,
  TrendingUp,
  AlertTriangle,
  ChevronRight,
  Calendar,
  X,
  MessageCircle,
  Instagram,
  Facebook,
  Globe,
  User,
  Building2,
  MapPin,
  Sparkles,
  Send,
  Clock,
} from "lucide-react";

const Analytics = ({ setTitle, setDesc }) => {
  // 1. Set Header
  useEffect(() => {
    setTitle("AI & Analisis Tren");
    setDesc("Insight berbasis data untuk pengambilan keputusan strategis.");
  }, [setTitle, setDesc]);

  // State untuk Modal Buat Tiket (Form Disposisi)
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [selectedOPD, setSelectedOPD] = useState("");

  const [period, setPeriod] = useState("Minggu Ini");
  const [deadline, setDeadline] = useState("");

  // --- STATE & LOGIC UNTUK MODAL DETAIL ---
  const [selectedCluster, setSelectedCluster] = useState(null); // Menyimpan cluster yang diklik
  const [clusterReports, setClusterReports] = useState([]); // Menyimpan list chat laporan

  // Fungsi simulasi mengambil data raw laporan berdasarkan topik
  const generateRawReports = (topic) => {
    // Ceritanya ini request ke Database mengambil semua chat terkait topik ini
    const dummyNames = [
      "Budi Santoso",
      "Siti Aminah",
      "Joko Wi",
      "Rina Nose",
      "User_123",
      "Anonim",
    ];
    const sources = ["WhatsApp", "Instagram", "Facebook", "Website"];

    return Array.from({ length: 8 }).map((_, i) => ({
      id: i + 1,
      user: dummyNames[i % dummyNames.length],
      source: sources[i % sources.length],
      message: `Lapor min, terkait ${topic}, kondisinya makin parah. Tolong segera ditindaklanjuti. Foto bukti terlampir.`,
      time: `${Math.floor(Math.random() * 24)} jam lalu`,
    }));
  };

  const handleOpenDetail = (issue) => {
    const reports = generateRawReports(issue.topic);
    setClusterReports(reports);
    setSelectedCluster(issue);
  };

  const handleCloseDetail = () => {
    setSelectedCluster(null);
  };

  // Helper Icon Sumber
  const getSourceIcon = (source) => {
    switch (source) {
      case "WhatsApp":
        return <MessageCircle size={16} className="text-green-600" />;
      case "Instagram":
        return <Instagram size={16} className="text-pink-600" />;
      case "Facebook":
        return <Facebook size={16} className="text-blue-600" />;
      default:
        return <Globe size={16} className="text-indigo-600" />;
    }
  };

  const handleSendTicket = () => {
    alert(`Tiket Gabungan berhasil dikirim ke: ${selectedOPD}`);
    setIsTicketModalOpen(false);
    setSelectedCluster(null); // Tutup semua
  };

  const handleOpenTicketForm = () => {
    // 1. AI Menebak OPD berdasarkan topik (Simulasi Logic Sederhana)
    const topic = selectedCluster.topic.toLowerCase();
    let aiSuggestion = "";

    if (topic.includes("jalan") || topic.includes("jembatan")) {
      aiSuggestion = "Dinas PUPR";
    } else if (topic.includes("sampah") || topic.includes("sungai")) {
      aiSuggestion = "Dinas Lingkungan Hidup";
    } else if (topic.includes("lampu") || topic.includes("gelap")) {
      aiSuggestion = "Dinas Perhubungan"; // Dishub biasanya urus PJU
    } else {
      aiSuggestion = "Kecamatan Tawangmangu"; // Default fallback
    }

    setSelectedOPD(aiSuggestion); // Set default pilihan ke saran AI
    setIsTicketModalOpen(true); // Buka modal form
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen relative">
      {/* --- KONTEN UTAMA (Sama seperti sebelumnya) --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Filter Periode */}
        <div className="col-span-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Calendar size={20} className="text-slate-500" />
            Periode Analisis
          </h3>
          <select
            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none mb-4"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option>Hari Ini</option>
            <option>Minggu Ini</option>
            <option>Bulan Ini</option>
          </select>
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <p className="text-xs text-blue-600 font-bold mb-1 uppercase">
              Total Laporan
            </p>
            <p className="text-3xl font-bold text-blue-900">1,240</p>
          </div>
        </div>

        {/* AI Insight */}
        <div className="col-span-1 lg:col-span-2 bg-gradient-to-r from-emerald-900 to-emerald-700 p-6 rounded-xl shadow-lg text-white relative overflow-hidden">
          <BrainCircuit
            size={120}
            className="absolute -right-6 -bottom-6 text-white opacity-10"
          />
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <BrainCircuit size={20} /> AI Recommendation
            </h3>
            <p className="text-emerald-100 text-sm mb-4 max-w-xl">
              "Terdeteksi lonjakan keluhan Infrastruktur di Kec. Tasikmadu.
              Disarankan koordinasi dengan Dinas PUPR."
            </p>
          </div>
        </div>
      </div>

      {/* Grafik */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Tren Laporan</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#3b82f6"
                  fill="url(#colorTotal)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grafik Kategori */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Top Kategori</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryRank}
                layout="vertical"
                margin={{ left: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#f1f5f9"
                />
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  width={100}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={20}>
                  {categoryRank.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* --- LIST CLUSTER ISSUES --- */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800">
            Isu Paling Banyak Dikeluhkan (Clustered)
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {trendingIssues.map((issue) => (
            <div
              key={issue.id}
              className="p-6 hover:bg-slate-50 transition group"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 pr-6">
                  <h4 className="font-bold text-slate-800 text-lg">
                    {issue.topic}
                  </h4>
                  <p className="text-slate-600 text-sm mb-2">{issue.summary}</p>
                  <div className="flex gap-2">
                    {issue.keywords.map((kw, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded"
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right flex flex-col items-end gap-2">
                  <span className="text-2xl font-bold text-slate-800">
                    {issue.count}
                  </span>
                  {/* TOMBOL LIHAT SEMUA */}
                  <button
                    onClick={() => handleOpenDetail(issue)}
                    className="flex items-center gap-1 text-sm font-bold text-emerald-600 hover:text-emerald-800 transition"
                  >
                    Lihat Semua Laporan
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- COMPONENT SLIDE-OVER (MODAL KANAN) --- */}
      {selectedCluster && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop (Layar Gelap) */}
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
            onClick={handleCloseDetail}
          ></div>

          {/* Panel Konten */}
          <div className="relative w-full max-w-xl bg-slate-50 h-full shadow-2xl flex flex-col animate-slide-in-right">
            {/* Header Modal */}
            <div className="p-6 bg-white border-b border-slate-200 flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-2 py-1 rounded">
                  Cluster #{selectedCluster.id}
                </span>
                <h2 className="text-xl font-bold text-slate-800 mt-2 leading-tight">
                  {selectedCluster.topic}
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Total {selectedCluster.count} laporan masyarakat terkumpul
                  dalam topik ini.
                </p>
              </div>
              <button
                onClick={handleCloseDetail}
                className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition"
              >
                <X size={24} />
              </button>
            </div>

            {/* List Chat Laporan */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {clusterReports.map((report) => (
                <div
                  key={report.id}
                  className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition"
                >
                  {/* Header Chat: User & Source */}
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                        <User size={14} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">
                          {report.user}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {report.time}
                        </p>
                      </div>
                    </div>

                    {/* Badge Sumber */}
                    <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                      {getSourceIcon(report.source)}
                      <span className="text-xs font-medium text-slate-600">
                        {report.source}
                      </span>
                    </div>
                  </div>

                  {/* Isi Pesan */}
                  <div className="bg-slate-50 p-3 rounded-lg rounded-tl-none border border-slate-100">
                    <p className="text-sm text-slate-700 leading-relaxed">
                      "{report.message}"
                    </p>
                  </div>

                  {/* Footer Chat: Action */}
                  <div className="mt-3 flex justify-end gap-2">
                    <button className="text-xs font-medium text-slate-400 hover:text-emerald-600 transition">
                      Lihat Profil
                    </button>
                    <span className="text-slate-300">|</span>
                    <button className="text-xs font-medium text-slate-400 hover:text-emerald-600 transition">
                      Balas Pesan
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Modal: Tombol Aksi Utama */}
            <div className="p-4 bg-white border-t border-slate-200 flex justify-end gap-3">
              <button
                onClick={handleCloseDetail}
                className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-lg transition"
              >
                Tutup
              </button>
              <button
                onClick={handleOpenTicketForm}
                className="px-4 py-2 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-lg shadow-emerald-600/20 transition"
              >
                Buat Tiket Gabungan ({selectedCluster.count})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL 2: FORM DISPOSISI OPD (INITI DARI PERTANYAAN ANDA) --- */}
      {isTicketModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm"></div>

          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl z-10 overflow-hidden transform transition-all scale-100">
            {/* Header Modal */}
            <div className="bg-slate-50 p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Building2 className="text-emerald-600" />
                Disposisi ke Dinas Terkait
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Tentukan siapa yang bertanggung jawab menangani isu ini.
              </p>
            </div>

            <div className="p-6 space-y-6">
              {/* Review Isu Singkat */}
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <span className="text-xs font-bold text-slate-500 uppercase">
                  Isu Terpilih
                </span>
                <p className="font-bold text-slate-800">
                  {selectedCluster?.topic}
                </p>
                <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                  <MapPin size={14} />
                  <span>Lokasi terdeteksi: Tawangmangu (Area Jalan Raya)</span>
                </div>
              </div>

              {/* Form Pemilihan OPD */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Target Disposisi (OPD)
                </label>

                <div className="relative">
                  <select
                    className="w-full p-3 pl-4 pr-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none appearance-none bg-white text-slate-800 font-medium"
                    value={selectedOPD}
                    onChange={(e) => setSelectedOPD(e.target.value)}
                  >
                    <option value="Dinas PUPR">Dinas PUPR (Bina Marga)</option>
                    <option value="Dinas Lingkungan Hidup">
                      Dinas Lingkungan Hidup
                    </option>
                    <option value="Dinas Perhubungan">Dinas Perhubungan</option>
                    <option value="Satpol PP">Satpol PP</option>
                    <option value="Kecamatan Tawangmangu">
                      Kecamatan Tawangmangu
                    </option>
                    <option value="Kecamatan Karanganyar">
                      Kecamatan Karanganyar
                    </option>
                  </select>

                  {/* Icon Panah Dropdown */}
                  <div className="absolute right-3 top-3.5 pointer-events-none text-slate-400">
                    <ChevronRight size={20} className="rotate-90" />
                  </div>
                </div>

                {/* Indikator AI Suggestion */}
                <div className="mt-2 flex items-start gap-2 animate-pulse">
                  <Sparkles size={16} className="text-purple-600 mt-0.5" />
                  <p className="text-xs text-purple-700 font-medium">
                    AI merekomendasikan <strong>{selectedOPD}</strong>{" "}
                    berdasarkan kata kunci "Jalan" dan lokasi "Utama".
                    <br />
                    <span className="text-slate-400 font-normal italic">
                      (Silakan ubah manual jika ini adalah Jalan Desa/Gang)
                    </span>
                  </p>
                </div>
              </div>

              {/* --- FITUR BARU: BATAS WAKTU (DEADLINE) --- */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                  <Clock size={16} className="text-slate-500" />
                  Batas Waktu Pengerjaan (Deadline)
                </label>
                <div className="flex gap-2 mb-2">
                  {/* Tombol Cepat (Quick Actions) */}
                  <button
                    onClick={() => {
                      const d = new Date();
                      d.setDate(d.getDate() + 3);
                      setDeadline(d.toISOString().split("T")[0]);
                    }}
                    className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded border border-slate-200 font-medium text-slate-600"
                  >
                    3 Hari (Standar)
                  </button>
                  <button
                    onClick={() => {
                      const d = new Date();
                      d.setDate(d.getDate() + 7);
                      setDeadline(d.toISOString().split("T")[0]);
                    }}
                    className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded border border-slate-200 font-medium text-slate-600"
                  >
                    7 Hari (Sedang)
                  </button>
                  <button
                    onClick={() => {
                      const d = new Date();
                      d.setDate(d.getDate() + 14);
                      setDeadline(d.toISOString().split("T")[0]);
                    }}
                    className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded border border-slate-200 font-medium text-slate-600"
                  >
                    14 Hari (Berat)
                  </button>
                </div>
                <input
                  type="date"
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-slate-700 font-medium cursor-pointer"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                />
                <p className="text-xs text-slate-400 mt-1 italic">
                  *OPD akan menerima notifikasi "Overdue" jika melebihi tanggal
                  ini.
                </p>
              </div>

              {/* Catatan Tambahan */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Instruksi Khusus (Opsional)
                </label>
                <textarea
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none h-24 text-sm"
                  placeholder="Contoh: Tolong prioritaskan karena jalur mudik..."
                ></textarea>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button
                onClick={() => setIsTicketModalOpen(false)}
                className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-600 font-bold text-sm hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button
                onClick={handleSendTicket}
                className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 shadow-lg shadow-emerald-500/30 flex items-center gap-2 transition transform active:scale-95"
              >
                <Send size={16} />
                Kirim Perintah Kerja
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;
