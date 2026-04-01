import React, { useEffect, useState } from "react";
import Table from "../../components/Table";
import { notif } from "../../data/notifikasi"; // Ganti sumber data
import { stats } from "../../data/dashboard";
import StatsCard from "../../components/StatsCard";
import DispositionForm from "../../components/DispositionForm"; // Import komponen baru
import {
  Search,
  Filter,
  MessageCircle,
  Instagram,
  Facebook,
  Globe,
  X,
  MapPin,
  BrainCircuit,
  GitMerge,
  Layers,
} from "lucide-react";
import { useLocation } from "react-router-dom";

const TicketsPage = ({ setTitle, setDesc }) => {
  const location = useLocation();

  useEffect(() => {
    setTitle("Daftar Keluhan Masuk");
    setDesc(
      "Kelola laporan masyarakat, filter berdasarkan sumber, dan disposisi.",
    );
  }, [setTitle, setDesc]);

  // State Filter
  const initialStatus = location.state?.autoFilterStatus || "";
  const initialSource = location.state?.autoFilterSource || "";

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState(initialStatus);
  const [filterSource, setFilterSource] = useState(initialSource);

  // State Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Sesuai gambar (6 baris)

  // State Detail Modal
  const [selectedTicket, setSelectedTicket] = useState(null);
  // State untuk Modal Keluhan Serupa
  const [similarTicketModal, setSimilarTicketModal] = useState(null);
  // State untuk Modal Disposisi
  const [isDispositionOpen, setIsDispositionOpen] = useState(false);
  // State untuk menyimpan cluster yang akan dibuatkan tiket
  const [clusterToTicket, setClusterToTicket] = useState(null);

  // Helper untuk format waktu
  const formatTimestamp = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    const now = new Date();
    const seconds = Math.round((now - date) / 1000);
    const minutes = Math.round(seconds / 60);
    const hours = Math.round(minutes / 60);
    const days = Math.round(hours / 24);

    if (seconds < 60) return "Baru saja";
    if (minutes < 60) return `${minutes} menit lalu`;
    if (hours < 24) return `${hours} jam lalu`;
    if (days === 1) return "Kemarin";
    if (days < 7) return `${days} hari lalu`;

    return date.toLocaleDateString("id-ID");
  };

  // --- State untuk data keluhan agar bisa diupdate ---
  const [complaints, setComplaints] = useState(
    notif.filter((item) => item.category === "Keluhan"),
  );

  // --- LOGIC UNTUK KELUHAN SERUPA ---
  const handleOpenSimilar = (ticket) => {
    if (!ticket.aiAnalysisResult?.suggestedTitle) return;

    // Cari semua keluhan dengan judul AI yang sama
    const group = complaints.filter(
      (item) =>
        item.aiAnalysisResult?.suggestedTitle ===
        ticket.aiAnalysisResult.suggestedTitle,
    );

    // Cari master tiket (yang sudah punya ticketId)
    const masterTicket = group.find((item) => item.ticketId);

    setSimilarTicketModal({ group, masterTicket });
  };

  const handleMerge = (targetTicket, sourceTicketId) => {
    if (
      window.confirm(
        `Gabungkan laporan #${targetTicket.id} ke tiket ${sourceTicketId}? Status akan diubah menjadi 'Sedang dikerjakan'.`,
      )
    ) {
      const updatedComplaints = complaints.map((c) => {
        if (c.id === targetTicket.id) {
          return {
            ...c,
            ticketId: sourceTicketId,
            status: "Sedang dikerjakan", // Otomatis update status
          };
        }
        return c;
      });
      setComplaints(updatedComplaints);
      alert(`Laporan #${targetTicket.id} berhasil digabungkan!`);
      setSimilarTicketModal(null); // Tutup modal
    }
  };

  const handleOpenDisposition = (group) => {
    setClusterToTicket(group); // Simpan grup keluhan
    setIsDispositionOpen(true); // Buka modal disposisi
    setSimilarTicketModal(null); // Tutup modal keluhan serupa
  };

  const handleDispositionSubmit = (formData) => {
    // 1. Generate ID Tiket baru
    const newTicketId = `MST-${new Date().getTime().toString().slice(-6)}`;

    // 2. Dapatkan semua ID dari cluster yang akan digabung
    const idsToUpdate = clusterToTicket.map((item) => item.id);

    // 3. Update state 'complaints'
    const updatedComplaints = complaints.map((c) => {
      if (idsToUpdate.includes(c.id)) {
        return {
          ...c,
          ticketId: newTicketId,
          status: "Dikirim ke OPD", // Status awal setelah disposisi
        };
      }
      return c;
    });

    setComplaints(updatedComplaints);

    // 4. Tutup modal dan reset state
    setIsDispositionOpen(false);
    setClusterToTicket(null);

    // 5. Beri notifikasi
    alert(
      `Tiket ${newTicketId} berhasil dibuat dan dikirim ke ${formData.opd}.`,
    );
  };

  // Hitung jumlah untuk setiap status untuk ditampilkan di StatsCard
  const statusCounts = {
    total: complaints.length,
    baru: complaints.filter((item) => item.status === "Baru").length,
    dikirim: complaints.filter((item) => item.status === "Dikirim ke OPD")
      .length,
    dikerjakan: complaints.filter((item) => item.status === "Sedang dikerjakan")
      .length,
    selesai: complaints.filter((item) => item.status === "Selesai").length,
  };

  // Logic Filtering
  const filteredData = complaints.filter((ticket) => {
    const matchSearch =
      ticket.messageContent.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.senderName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchSource = filterSource ? ticket.source === filterSource : true;
    const matchStatus = filterStatus ? ticket.status === filterStatus : true;

    return matchSearch && matchSource && matchStatus;
  });

  // Logic Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  // --- DEFINISI KOLOM ---
  const columns = [
    {
      header: "Sumber",
      accessor: "source",
      render: (row) => {
        const sourceStyles = {
          WhatsApp: {
            icon: MessageCircle,
            bg: "bg-green-100",
            color: "text-green-600",
          },
          Instagram: {
            icon: Instagram,
            bg: "bg-pink-100",
            color: "text-pink-600",
          },
          Facebook: {
            icon: Facebook,
            bg: "bg-blue-100",
            color: "text-blue-600",
          },
          Website: {
            icon: Globe,
            bg: "bg-indigo-100",
            color: "text-indigo-600",
          },
        };
        const style = sourceStyles[row.source] || sourceStyles.Website;
        const Icon = style.icon;

        return (
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${style.bg} ${style.color}`}
          >
            <Icon size={20} />
          </div>
        );
      },
    },
    {
      header: "ID Tiket",
      accessor: "ticketId",
      render: (row) => (
        <span className="font-mono font-bold text-slate-600 text-xs bg-slate-100 px-2 py-1 rounded border border-slate-200">
          {
            // Jika tidak ada ticketId, gunakan ID pesan sebagai fallback
            row.ticketId || `MSG-${row.id}`
          }
        </span>
      ),
    },
    {
      header: "Ringkasan Keluhan",
      accessor: "messageContent",
      render: (row) => {
        const title =
          row.messageContent.split(" ").slice(0, 5).join(" ") + "...";

        return (
          <div className="max-w-md">
            <h4 className="font-bold text-slate-800 text-sm mb-1">{title}</h4>
            <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
              {row.messageContent}
            </p>
          </div>
        );
      },
    },
    {
      header: "Status",
      accessor: "status",
      render: (row) => {
        const statusMap = {
          Baru: { label: "Baru", style: "bg-orange-100 text-orange-700" },
          "Dikirim ke OPD": {
            label: "Dikirim ke OPD",
            style: "bg-indigo-100 text-indigo-700",
          },
          "Sedang dikerjakan": {
            label: "Sedang Dikerjakan",
            style: "bg-blue-100 text-blue-700",
          },
          Selesai: {
            label: "Selesai",
            style: "bg-emerald-100 text-emerald-700",
          },
        };
        const status = statusMap[row.status] || statusMap.Baru;
        return (
          <span
            className={`px-3 py-1 rounded text-xs font-bold ${status.style}`}
          >
            {status.label}
          </span>
        );
      },
    },
    {
      header: "Waktu",
      accessor: "timestamp",
      render: (row) => (
        <span className="text-xs text-slate-500 font-medium whitespace-nowrap">
          {formatTimestamp(row.timestamp)}
        </span>
      ),
    },
    {
      header: "Aksi",
      accessor: "id",
      render: (row) => {
        // Cek apakah ada keluhan serupa untuk menampilkan tombol secara kondisional
        const similarCount = complaints.filter(
          (item) =>
            item.aiAnalysisResult?.suggestedTitle ===
              row.aiAnalysisResult?.suggestedTitle && item.id !== row.id,
        ).length;
        return (
          <div className="flex items-center gap-2">
            {similarCount > 0 && (
              <button
                onClick={() => handleOpenSimilar(row)}
                title="Lihat Keluhan yang Sama"
                className="border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold px-3 py-2 rounded-lg transition shadow-sm"
              >
                <GitMerge size={14} />
              </button>
            )}
            <button
              onClick={() => setSelectedTicket(row)}
              className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold px-4 py-2 rounded-lg transition shadow-sm"
            >
              Lihat Detail
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* 1. KARTU STATISTIK (Filter Cepat) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        {stats.map((item, index) => {
          // Mapping status untuk filter saat diklik
          let statusValue = "";
          const t = item.title.toLowerCase();
          let dynamicValue = item.value;

          if (t.includes("total")) {
            dynamicValue = statusCounts.total;
          } else if (t.includes("baru")) {
            statusValue = "Baru";
            dynamicValue = statusCounts.baru;
          } else if (t.includes("dikirim")) {
            statusValue = "Dikirim ke OPD";
            dynamicValue = statusCounts.dikirim;
          } else if (t.includes("sedang")) {
            statusValue = "Sedang dikerjakan";
            dynamicValue = statusCounts.dikerjakan;
          } else if (t.includes("selesai")) {
            statusValue = "Selesai";
            dynamicValue = statusCounts.selesai;
          }

          return (
            <div
              key={index}
              onClick={() => setFilterStatus(statusValue)}
              className="cursor-pointer transition-transform hover:scale-[1.02]"
            >
              <StatsCard {...item} value={dynamicValue.toString()} />
            </div>
          );
        })}
      </div>

      {/* FILTER SECTION (Style Baru) */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-6">
        {/* Baris 1: Search Bar Full Width */}
        <div className="relative mb-4">
          <Search
            className="absolute left-4 top-3.5 text-slate-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Cari isi keluhan atau nama pengirim..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-slate-200 focus:outline-none transition text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Baris 2: Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center text-slate-500 mr-2">
            <Filter size={16} className="mr-2" />
            <span className="text-sm font-medium">Filter:</span>
          </div>

          <select
            className="bg-slate-50 border border-slate-200 text-slate-600 text-sm rounded-lg px-4 py-2 focus:outline-none focus:border-slate-400 cursor-pointer hover:bg-slate-100 transition"
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
          >
            <option value="">Semua Sumber</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
          </select>

          <select
            className="bg-slate-50 border border-slate-200 text-slate-600 text-sm rounded-lg px-4 py-2 focus:outline-none focus:border-slate-400 cursor-pointer hover:bg-slate-100 transition"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">Semua Status</option>
            <option value="Baru">Baru</option>
            <option value="Dikirim ke OPD">Dikirim ke OPD</option>
            <option value="Sedang dikerjakan">Sedang Dikerjakan</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <Table
        columns={columns}
        data={paginatedData}
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredData.length}
        itemsPerPage={itemsPerPage}
        startIndex={startIndex}
        onPageChange={setCurrentPage}
      />

      {/* --- MODAL FORM DISPOSISI --- */}
      {isDispositionOpen && clusterToTicket && (
        <DispositionForm
          isOpen={isDispositionOpen}
          onClose={() => setIsDispositionOpen(false)}
          onSubmit={handleDispositionSubmit}
          issueTopic={
            clusterToTicket[0].aiAnalysisResult?.suggestedTitle ||
            "Keluhan Gabungan"
          }
          issueLocation={clusterToTicket[0].aiAnalysisResult?.detectedLocation}
          reportCount={clusterToTicket.length}
        />
      )}

      {/* --- MODAL KELUHAN SERUPA --- */}
      {similarTicketModal && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-6 border-b flex justify-between items-start bg-slate-50">
              <div>
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <GitMerge size={18} className="text-blue-600" />
                  Keluhan Serupa Ditemukan
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Topik: "
                  {similarTicketModal.group[0].aiAnalysisResult?.suggestedTitle}
                  "
                </p>
              </div>
              <button
                onClick={() => setSimilarTicketModal(null)}
                className="p-2 hover:bg-slate-200 rounded-full transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body (List Keluhan) */}
            <div className="p-6 overflow-y-auto space-y-3">
              {similarTicketModal.group.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border flex items-start gap-4 transition-all bg-white hover:border-slate-300"
                >
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-sm font-bold text-slate-800">
                        {item.senderName}
                      </p>
                      <span className="text-xs text-slate-400">
                        {formatTimestamp(item.timestamp)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 italic mb-3">
                      "{item.messageContent}"
                    </p>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono font-bold text-xs px-2 py-1 rounded border ${
                          item.ticketId
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-slate-100 text-slate-500 border-slate-200"
                        }`}
                      >
                        {item.ticketId || `MSG-${item.id}`}
                      </span>

                      {/* Tombol Gabung, muncul jika item ini belum punya tiket & ada master tiket */}
                      {!item.ticketId && similarTicketModal.masterTicket && (
                        <button
                          onClick={() =>
                            handleMerge(
                              item,
                              similarTicketModal.masterTicket.ticketId,
                            )
                          }
                          className="flex items-center gap-1.5 text-xs font-bold text-white bg-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-700 transition"
                        >
                          <Layers size={12} />
                          Gabung ke {similarTicketModal.masterTicket.ticketId}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t flex justify-between items-center">
              <p className="text-xs text-slate-500">
                Total {similarTicketModal.group.length} keluhan serupa.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setSimilarTicketModal(null)}
                  className="px-4 py-2 text-sm font-bold text-slate-600 bg-slate-200 hover:bg-slate-300 rounded-lg transition"
                >
                  Tutup
                </button>
                {/* Tombol Buat Tiket, hanya muncul jika belum ada master tiket */}
                {!similarTicketModal.masterTicket && (
                  <button
                    onClick={() =>
                      handleOpenDisposition(similarTicketModal.group)
                    }
                    className="px-4 py-2 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition"
                  >
                    Buat Tiket Gabungan
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTicket && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header Modal */}
            <div className="p-6 border-b flex justify-between items-center bg-slate-50">
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Detail Laporan #{selectedTicket.id}
                </h3>
                <p className="text-xs text-slate-500">
                  Diterima pada {formatTimestamp(selectedTicket.timestamp)} dari{" "}
                  {selectedTicket.senderName}
                </p>
              </div>
              <button
                onClick={() => setSelectedTicket(null)}
                className="p-2 hover:bg-slate-200 rounded-full transition"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {/* 1. Konten Keluhan */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Isi Keluhan
                </label>
                <p className="text-slate-800 mt-1 leading-relaxed font-medium">
                  "{selectedTicket.messageContent}"
                </p>
              </div>

              {/* 2. Visual & Lokasi (Simulasi) */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                    Lampiran Foto
                  </label>
                  <div className="aspect-video bg-slate-200 rounded-lg flex items-center justify-center text-slate-400 italic text-xs border-2 border-dashed border-slate-300">
                    [Foto Laporan Warga]
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                    Titik Lokasi
                  </label>
                  <div className="aspect-video bg-blue-50 rounded-lg flex flex-col items-center justify-center text-blue-400 text-xs border border-blue-100">
                    <MapPin size={24} className="mb-1" />
                    <span>{selectedTicket.location}</span>
                  </div>
                </div>
              </div>

              {/* 3. Status AI Analytics */}
              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                <h4 className="text-sm font-bold text-emerald-800 flex items-center gap-2 mb-2">
                  <BrainCircuit size={16} /> AI Analysis Result
                </h4>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="text-emerald-700">
                    Sentimen:{" "}
                    <span className="font-bold">Negatif (Frustrasi)</span>
                  </div>
                  <div className="text-emerald-700">
                    Urgensi: <span className="font-bold">Tinggi</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Aksi */}
            <div className="p-4 bg-slate-50 border-t flex justify-end gap-3">
              <button className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 rounded-lg transition">
                Tandai Hoax
              </button>
              <button className="px-4 py-2 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-lg transition flex items-center gap-2">
                <MessageCircle size={16} /> Hubungi Pelapor
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketsPage;
