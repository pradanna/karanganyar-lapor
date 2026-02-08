import React, { useEffect, useState } from "react";
import {
  Building2,
  CheckCircle2,
  AlertCircle,
  Send,
  TrendingUp,
  X,
  Clock,
  MapPin,
  Calendar,
} from "lucide-react";

// Import Data Baru
import { opdSummaryData, opdDetailTickets } from "../data/opdStatus";

const OPDStatus = ({ setTitle, setDesc }) => {
  useEffect(() => {
    setTitle("Monitoring Kinerja OPD");
    setDesc("Pantau kecepatan respon dan penyelesaian masalah tiap dinas.");
  }, [setTitle, setDesc]);

  // State untuk Modal
  const [selectedOPD, setSelectedOPD] = useState(null);

  // Helper Warna Status
  const getStatusBadge = (status, isOverdue) => {
    if (status === "Done")
      return (
        <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs font-bold">
          Selesai
        </span>
      );
    if (isOverdue)
      return (
        <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
          <AlertCircle size={10} /> Terlambat
        </span>
      );
    if (status === "Process")
      return (
        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">
          Dikerjakan
        </span>
      );
    return (
      <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-bold">
        Menunggu
      </span>
    );
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen relative">
      {/* --- SECTION 1: STATISTIK GLOBAL --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-slate-500 text-sm font-medium">
              Total Tiket Disposisi
            </p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">370</h3>
          </div>
          <div className="p-4 bg-blue-50 text-blue-600 rounded-full">
            <Send size={24} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-slate-500 text-sm font-medium">
              Tingkat Penyelesaian
            </p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">78%</h3>
          </div>
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full">
            <TrendingUp size={24} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-slate-500 text-sm font-medium">
              Tiket Terlambat (Overdue)
            </p>
            <h3 className="text-3xl font-bold text-red-600 mt-1">29</h3>
          </div>
          <div className="p-4 bg-red-50 text-red-600 rounded-full">
            <AlertCircle size={24} />
          </div>
        </div>
      </div>

      {/* --- SECTION 2: LIST KARTU OPD --- */}
      <h3 className="font-bold text-lg text-slate-800 mb-6">
        Rapor Kinerja Dinas
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {opdSummaryData.map((opd) => (
          <div
            key={opd.id}
            className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition group overflow-hidden"
          >
            {/* Header Kartu */}
            <div className="p-6 border-b border-slate-100 flex justify-between items-start">
              <div className="flex gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    opd.status === "critical"
                      ? "bg-red-100 text-red-600"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  <Building2 size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{opd.name}</h4>
                  <p className="text-xs text-slate-500">Ka: {opd.head}</p>
                </div>
              </div>
              <div
                className={`text-sm font-bold px-2 py-1 rounded ${
                  opd.score < 60
                    ? "bg-red-100 text-red-700"
                    : opd.score < 80
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-emerald-100 text-emerald-700"
                }`}
              >
                Skor: {opd.score}
              </div>
            </div>

            {/* Body Kartu */}
            <div className="p-6 space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">Penyelesaian</span>
                  <span className="font-bold text-slate-700">
                    {Math.round((opd.completed / opd.total) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${opd.status === "critical" ? "bg-red-500" : "bg-emerald-500"}`}
                    style={{ width: `${(opd.completed / opd.total) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 bg-slate-50 rounded">
                  <strong>{opd.process}</strong> Proses
                </div>
                <div className="p-2 bg-slate-50 rounded">
                  <strong>{opd.pending}</strong> Pending
                </div>
                <div className="p-2 bg-red-50 text-red-700 rounded border border-red-100">
                  <strong>{opd.overdue}</strong> Telat
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 bg-slate-50 border-t border-slate-100">
              <button
                onClick={() => setSelectedOPD(opd)} // Buka Modal
                className="flex items-center justify-center gap-2 w-full py-2 text-xs font-bold text-slate-600 border border-slate-300 bg-white rounded-lg hover:bg-slate-100 transition"
              >
                Lihat Detail Pengerjaan
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- MODAL DETAIL PENGERJAAN OPD --- */}
      {selectedOPD && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setSelectedOPD(null)}
          ></div>

          <div className="bg-white w-full max-w-4xl h-[80vh] rounded-2xl shadow-2xl z-10 flex flex-col overflow-hidden animate-fade-in-up">
            {/* Header Modal */}
            <div className="p-6 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  {selectedOPD.name}
                </h2>
                <p className="text-sm text-slate-500">
                  Kepala Dinas: {selectedOPD.head} | Total Beban:{" "}
                  {selectedOPD.total} Tiket
                </p>
              </div>
              <button
                onClick={() => setSelectedOPD(null)}
                className="p-2 hover:bg-slate-200 rounded-full text-slate-500"
              >
                <X size={24} />
              </button>
            </div>

            {/* Body Modal (Tabel Tiket) */}
            <div className="flex-1 overflow-auto p-6 bg-white">
              <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                <Clock size={18} />
                Daftar Tiket Aktif & Terlambat
              </h3>

              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="p-4">ID & Masalah</th>
                      <th className="p-4">Lokasi</th>
                      <th className="p-4">Tgl Lapor</th>
                      <th className="p-4">Deadline (Est)</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Catatan Progress</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {opdDetailTickets.map((ticket, idx) => (
                      <tr
                        key={idx}
                        className={`hover:bg-slate-50 transition ${ticket.isOverdue ? "bg-red-50/50" : ""}`}
                      >
                        <td className="p-4 align-top">
                          <span className="font-bold text-slate-800 block">
                            {ticket.id}
                          </span>
                          <span className="text-slate-600">{ticket.issue}</span>
                        </td>
                        <td className="p-4 align-top text-slate-600">
                          <div className="flex items-center gap-1">
                            <MapPin size={12} className="text-slate-400" />{" "}
                            {ticket.location}
                          </div>
                        </td>
                        <td className="p-4 align-top text-slate-500">
                          {ticket.dateReported}
                        </td>
                        <td className="p-4 align-top">
                          <div
                            className={`flex items-center gap-1 font-medium ${ticket.isOverdue ? "text-red-600" : "text-slate-600"}`}
                          >
                            <Calendar size={12} />
                            {ticket.deadline}
                          </div>
                          {ticket.isOverdue && (
                            <span className="text-[10px] text-red-600 font-bold uppercase">
                              Overdue!
                            </span>
                          )}
                        </td>
                        <td className="p-4 align-top">
                          {getStatusBadge(ticket.status, ticket.isOverdue)}
                        </td>
                        <td className="p-4 align-top text-slate-500 text-xs italic border-l border-slate-100 pl-4">
                          "{ticket.progressNote}"
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer Modal */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button
                onClick={() => setSelectedOPD(null)}
                className="px-5 py-2 rounded-lg bg-slate-200 text-slate-700 font-bold hover:bg-slate-300 transition"
              >
                Tutup Detail
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OPDStatus;
