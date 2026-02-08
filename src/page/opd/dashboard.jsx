import React, { useState } from "react";
import {
  Clock,
  AlertCircle,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Image as ImageIcon,
  ExternalLink,
  Layers,
  Smartphone,
  Instagram,
  Facebook,
  X,
  Send,
  AlertTriangle,
  XCircle,
  Play,
} from "lucide-react";

const OPDDashboard = () => {
  const [showDetail, setShowDetail] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const [activeFilter, setActiveFilter] = useState("All");
  const countTasks = (status) => {
    if (status === "All") return masterTasks.length;
    return masterTasks.filter((task) => task.status === status).length;
  };
  // DATA SIMULASI: Master Ticket yang menggabungkan banyak laporan
  const masterTasks = [
    {
      id: "MST-2026-001",
      title: "Perbaikan Drainase & Sampah Meluap",
      location: "Pertigaan Tawangmangu (Depan Pasar)",
      priority: "Urgent",
      status: "Process",
      timeUpdate: "15 menit yang lalu",
      reports: [
        {
          id: "WA-882",
          sender: "62812xxxx112",
          platform: "WhatsApp",
          content:
            "Mohon pengerukan drainase depan pasar tawangmangu, air meluap ke jalan mas.",
          time: "08:15",
          image:
            "https://images.unsplash.com/photo-1590011571217-b35835694297?q=80&w=300&auto=format",
        },
        {
          id: "IG-441",
          sender: "@warga_karanganyar",
          platform: "Instagram",
          content:
            "Pasar Tawangmangu banjir lagi, baunya nggak enak banget dari got.",
          time: "09:30",
          image: null,
        },
      ],
    },
    {
      id: "MST-2026-002",
      title: "Lampu PJU Mati Total",
      location: "Jl. Lawu (Dekat Alun-alun)",
      priority: "Medium",
      status: "Pending",
      timeUpdate: "1 jam yang lalu",
      reports: [
        {
          id: "WA-901",
          sender: "62857xxxx990",
          platform: "WhatsApp",
          content:
            "Lampu jalan dekat alun-alun mati, gelap sekali kalau malam bahaya buat motor.",
          time: "19:00 (Kemarin)",
          image: null,
        },
      ],
    },
    {
      id: "MST-2026-003",
      title: "Pohon Tumbang Menutup Jalan",
      location: "Jl. Adi Sucipto (Dekat Colomadu)",
      priority: "Urgent",
      status: "Done",
      timeUpdate: "3 jam yang lalu",
      reports: [
        {
          id: "FB-202",
          sender: "Rina Wijaya",
          platform: "Facebook",
          content:
            "Ada pohon tumbang di jalan adi sucipto, tolong segera dievakuasi macet panjang.",
          time: "07:20",
          image:
            "https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?q=80&w=300&auto=format",
        },
      ],
    },
    {
      id: "MST-2026-004",
      title: "Penambalan Lubang Jalan (Overlay)",
      location: "Jl. Solo-Sragen KM 7",
      priority: "Medium",
      status: "Process",
      timeUpdate: "30 menit yang lalu",
      reports: [
        {
          id: "IG-992",
          sender: "@mas_jaten",
          platform: "Instagram",
          content:
            "Lubang jalan di KM 7 makin parah, kemarin ada yang jatuh kasihan.",
          time: "11:00",
          image:
            "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=300&auto=format",
        },
        {
          id: "WA-332",
          sender: "62899xxxx771",
          platform: "WhatsApp",
          content: "Lapor lubang jalan pak, lokasi KM 7 arah sragen.",
          time: "11:15",
          image: null,
        },
      ],
    },
    {
      id: "MST-2026-005",
      title: "Sampah Liar di Pinggir Jalan",
      location: "Kecamatan Gondangrejo",
      priority: "Low",
      status: "Pending",
      timeUpdate: "5 jam yang lalu",
      reports: [
        {
          id: "FB-004",
          sender: "Eko Prasetyo",
          platform: "Facebook",
          content:
            "Banyak tumpukan sampah liar di pinggir jalan Gondangrejo, baunya sangat mengganggu.",
          time: "06:45",
          image:
            "https://images.unsplash.com/photo-1530587191325-3db32d826c18?q=80&w=300&auto=format",
        },
      ],
    },
  ];

  const filteredTasks =
    activeFilter === "All"
      ? masterTasks
      : masterTasks.filter((task) => task.status === activeFilter);

  return (
    <div className="p-8 pt-4">
      {/* Kertas Statistik Singkat */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* SEMUA TUGAS */}
        <button
          onClick={() => setActiveFilter("All")}
          className={`p-6 rounded-2xl border-2 transition-all text-left group shadow-sm ${
            activeFilter === "All"
              ? "border-emerald-500 bg-emerald-50/30"
              : "bg-white border-slate-100 hover:border-emerald-200"
          }`}
        >
          <p
            className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${activeFilter === "All" ? "text-emerald-600" : "text-slate-500"}`}
          >
            Semua Tugas
          </p>
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-black text-slate-800">
              {countTasks("All")}
            </h3>
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${activeFilter === "All" ? "bg-emerald-500 text-white" : "bg-slate-50 text-slate-400"}`}
            >
              <Layers size={20} />
            </div>
          </div>
        </button>

        {/* TUGAS BARU (Pending) */}
        <button
          onClick={() => setActiveFilter("Pending")}
          className={`p-6 rounded-2xl border-2 transition-all text-left group shadow-sm ${
            activeFilter === "Pending"
              ? "border-blue-500 bg-blue-50/30"
              : "bg-white border-slate-100 hover:border-blue-200"
          }`}
        >
          <p
            className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${activeFilter === "Pending" ? "text-blue-600" : "text-slate-500"}`}
          >
            Tugas Baru
          </p>
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-black text-slate-800">
              {countTasks("Pending")}
            </h3>
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${activeFilter === "Pending" ? "bg-blue-500 text-white" : "bg-blue-50 text-blue-600"}`}
            >
              <AlertCircle size={20} />
            </div>
          </div>
        </button>

        {/* SEDANG PROSES */}
        <button
          onClick={() => setActiveFilter("Process")}
          className={`p-6 rounded-2xl border-2 transition-all text-left group shadow-sm ${
            activeFilter === "Process"
              ? "border-orange-500 bg-orange-50/30"
              : "bg-white border-slate-100 hover:border-orange-200"
          }`}
        >
          <p
            className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${activeFilter === "Process" ? "text-orange-600" : "text-slate-500"}`}
          >
            Sedang Proses
          </p>
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-black text-slate-800">
              {countTasks("Process")}
            </h3>
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${activeFilter === "Process" ? "bg-orange-500 text-white" : "bg-orange-50 text-orange-600"}`}
            >
              <Clock size={20} />
            </div>
          </div>
        </button>

        {/* SELESAI */}
        <button
          onClick={() => setActiveFilter("Done")}
          className={`p-6 rounded-2xl border-2 transition-all text-left group shadow-sm ${
            activeFilter === "Done"
              ? "border-emerald-500 bg-emerald-50/30"
              : "bg-white border-slate-100 hover:border-emerald-200"
          }`}
        >
          <p
            className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${activeFilter === "Done" ? "text-emerald-600" : "text-slate-500"}`}
          >
            Selesai (Bulan Ini)
          </p>
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-black text-slate-800">
              {countTasks("Done")}
            </h3>
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${activeFilter === "Done" ? "bg-emerald-500 text-white" : "bg-emerald-50 text-emerald-600"}`}
            >
              <CheckCircle2 size={20} />
            </div>
          </div>
        </button>
      </div>

      {/* Daftar Tugas */}
      <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        <Clock className="text-emerald-600" size={20} />
        Daftar Tugas
      </h2>

      <div className="space-y-6">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row"
            >
              {/* Status Bar Samping */}
              <div
                className={`w-2 ${task.priority === "Urgent" ? "bg-red-500" : "bg-orange-500"}`}
              ></div>

              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-100 text-slate-600 text-[10px] font-black px-2 py-1 rounded">
                      {task.id}
                    </span>
                    <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1">
                      <Layers size={10} /> {task.reports.length} Aduan Warga
                    </span>

                    {/* BADGE STATUS BARU */}
                    <span
                      className={`text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider ${
                        task.status === "Process"
                          ? "bg-orange-100 text-orange-600"
                          : task.status === "Pending"
                            ? "bg-slate-100 text-slate-500"
                            : "bg-emerald-100 text-emerald-600"
                      }`}
                    >
                      {task.status === "Process"
                        ? "● Sedang Dikerjakan"
                        : `● ${task.status}`}
                    </span>
                  </div>

                  <span className="text-xs text-slate-400 font-medium">
                    {task.timeUpdate}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-800 mb-2">
                  {task.title}
                </h3>

                <div className="flex items-center gap-2 text-slate-500 text-sm mb-6">
                  <MapPin size={16} className="text-red-500" />
                  {task.location}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col md:flex-row gap-3 mt-6">
                  <button
                    onClick={() => setShowDetail(true)}
                    className="flex-[2] flex items-center justify-center gap-2 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold text-sm transition-all active:scale-95"
                  >
                    <MessageSquare size={18} />
                    Lihat Detail Gabungan
                  </button>

                  {/* Tombol Tolak hanya muncul jika status belum Selesai/Done */}
                  {task.status !== "Done" && (
                    <button
                      onClick={() => setShowRejectModal(true)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-red-100 text-red-600 hover:bg-red-50 rounded-2xl font-bold text-sm transition-all active:scale-95"
                    >
                      <XCircle size={18} />
                      Tolak
                    </button>
                  )}

                  <button
                    className={`flex-[2] flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-sm transition-all active:scale-95 text-white shadow-lg
    ${
      task.status === "Done"
        ? "bg-emerald-300 shadow-emerald-200/50 cursor-default"
        : task.status === "Pending"
          ? "bg-blue-600 hover:bg-blue-700 shadow-blue-500/20" // Warna biru untuk 'Mulai'
          : "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20"
    }`}
                  >
                    {/* Icon dinamis berdasarkan status */}
                    {task.status === "Pending" ? (
                      <Play size={18} />
                    ) : (
                      <CheckCircle2 size={18} />
                    )}

                    {/* Label dinamis berdasarkan status */}
                    {task.status === "Done"
                      ? "Sudah Selesai"
                      : task.status === "Pending"
                        ? "Mulai Kerjakan"
                        : "Selesaikan Tugas"}
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-20 text-center bg-white rounded-3xl border border-dashed border-slate-300">
            <p className="text-slate-400 font-medium">
              Tidak ada tugas dengan status ini.
            </p>
          </div>
        )}
      </div>

      {/* MODAL TOLAK PEKERJAAN */}
      {showRejectModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setShowRejectModal(false)}
          ></div>
          <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="p-6 bg-red-50 border-b border-red-100 flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                <AlertTriangle size={20} />
              </div>
              <div>
                <h3 className="font-black text-slate-800">Tolak Tugas ini?</h3>
                <p className="text-xs text-red-600 font-medium">
                  Berikan alasan penolakan secara jelas.
                </p>
              </div>
            </div>

            <div className="p-6">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">
                Alasan Penolakan
              </label>
              <textarea
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-red-500 outline-none transition h-32 resize-none"
                placeholder="Contoh: Ini bukan wewenang PUPR, melainkan Dinas Perhubungan karena terkait marka jalan..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
              ></textarea>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <button
                  onClick={() => setShowRejectModal(false)}
                  className="py-3 px-4 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all"
                >
                  Batal
                </button>
                <button
                  onClick={() => {
                    alert("Laporan ditolak dengan alasan: " + rejectReason);
                    setShowRejectModal(false);
                  }}
                  className="py-3 px-4 bg-red-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-red-200 hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                >
                  <Send size={16} /> Kirim Alasan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL SIMULASI (Hanya muncul jika showDetail true) */}
      {showDetail && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setShowDetail(false)}
          ></div>
          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col max-h-[80vh]">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-black text-slate-800 flex items-center gap-2">
                <Layers size={18} className="text-blue-600" /> Rincian Laporan
                Gabungan
              </h3>
              <button
                onClick={() => setShowDetail(false)}
                className="p-2 hover:bg-slate-100 rounded-full text-slate-400"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              {masterTasks[0].reports.map((r, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-100"
                >
                  <div className="flex justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {r.platform === "WhatsApp" && (
                        <Smartphone size={14} className="text-green-600" />
                      )}
                      {r.platform === "Instagram" && (
                        <Instagram size={14} className="text-pink-600" />
                      )}
                      {r.platform === "Facebook" && (
                        <Facebook size={14} className="text-blue-700" />
                      )}
                      <span className="text-xs font-bold text-slate-700">
                        {r.sender}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold">
                      {r.time}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed italic">
                    "{r.content}"
                  </p>
                </div>
              ))}
            </div>
            <div className="p-6 bg-slate-50 rounded-b-3xl">
              <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest">
                Dikelompokkan secara otomatis oleh AI Smart City
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OPDDashboard;
