import React, { useEffect, useState } from "react";
import Table from "../../components/Table";
import { ticketsData } from "../../data/tickets";
import {
  Search,
  Filter,
  MessageCircle,
  Instagram,
  Facebook,
  Globe,
  Link2,
  GitMerge,
  X,
  MapPin,
  BrainCircuit,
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
  const initialCategory = location.state?.autoFilterCategory || "";
  const initialSource = location.state?.autoFilterSource || "";

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState(initialStatus);
  const [filterCategory, setFilterCategory] = useState(initialCategory);
  const [filterSource, setFilterSource] = useState(initialSource);

  // State Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Sesuai gambar (6 baris)

  //   DETAIL
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Logic Filtering
  const filteredData = ticketsData.filter((ticket) => {
    const matchSearch =
      ticket.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchSource = filterSource ? ticket.source === filterSource : true;
    const matchCategory = filterCategory
      ? ticket.category === filterCategory
      : true;
    const matchStatus = filterStatus ? ticket.status === filterStatus : true;

    return matchSearch && matchSource && matchCategory && matchStatus;
  });

  // --- UPDATE BAGIAN 2: LOGIC MERGING ---
  const handleMerge = (ticketId, parentId) => {
    if (
      window.confirm(
        `Gabungkan laporan ini ke Tiket Berjalan ${parentId}? Status akan otomatis mengikuti induknya.`,
      )
    ) {
      // Update data: Status jadi 'Process' & Hapus similarTo
      const updatedData = data.map((item) => {
        if (item.id === ticketId) {
          return {
            ...item,
            status: "Process", // Langsung jadi Process
            similarTo: null, // Hilangkan badge kuning
            mergedNote: `Digabung ke ${parentId}`, // Tambah catatan
          };
        }
        return item;
      });

      setData(updatedData);
      alert(
        "Berhasil digabungkan! User otomatis mendapat notifikasi 'Sedang Dikerjakan'.",
      );
    }
  };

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
      header: "Ringkasan Keluhan",
      accessor: "content",
      render: (row) => {
        const title = row.content.split(" ").slice(0, 5).join(" ") + "...";
        return (
          <div className="max-w-md">
            <h4 className="font-bold text-slate-800 text-sm mb-1">{title}</h4>
            <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
              {row.content}
            </p>

            {/* --- UPDATE BAGIAN 3A: BADGE SIMILARITY --- */}
            {row.similarTo && (
              <div className="mt-2 bg-yellow-50 border border-yellow-200 p-2 rounded-lg flex items-start gap-2 animate-pulse">
                <Link2 size={16} className="text-yellow-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-yellow-800 font-bold">
                    Mirip dengan {row.similarTo.id}
                  </p>
                  <p className="text-[10px] text-yellow-700">
                    "{row.similarTo.topic}" sedang dikerjakan.
                  </p>
                </div>
              </div>
            )}

            {/* Catatan jika sudah di-merge */}
            {row.mergedNote && (
              <span className="mt-1 text-xs text-blue-600 font-bold flex items-center gap-1">
                <GitMerge size={12} /> {row.mergedNote}
              </span>
            )}
          </div>
        );
      },
    },
    {
      header: "Kategori",
      accessor: "category",
      render: (row) => (
        <span className="px-3 py-1 rounded-full text-xs font-semibold border border-slate-200 text-slate-600 bg-white">
          {row.category}
        </span>
      ),
    },
    {
      header: "Lokasi",
      accessor: "location",
      render: (row) => (
        <span className="text-sm font-medium text-slate-600">
          {row.location}
        </span>
      ),
    },
    {
      header: "Status",
      accessor: "status",
      render: (row) => {
        const statusMap = {
          Pending: { label: "Baru", style: "bg-orange-100 text-orange-700" },
          Process: {
            label: "Dalam Proses",
            style: "bg-blue-100 text-blue-700",
          },
          Done: { label: "Selesai", style: "bg-emerald-100 text-emerald-700" },
        };
        const status = statusMap[row.status] || statusMap.Pending;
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
      accessor: "date",
      render: (row) => (
        <span className="text-xs text-slate-500 font-medium">{row.date}</span>
      ),
    },
    {
      header: "Aksi",
      accessor: "id",
      // --- UPDATE BAGIAN 3B: TOMBOL GABUNG ---
      render: (row) => {
        // Jika ada saran merge, tampilkan tombol GABUNG
        if (row.similarTo) {
          return (
            <div className="flex gap-3">
              <button
                onClick={() => handleMerge(row.id, row.similarTo.id)}
                className="flex items-center gap-1 bg-yellow-100 text-yellow-800 border border-yellow-200 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-yellow-200 transition shadow-sm"
              >
                <GitMerge size={14} />
                Gabung
              </button>

              <button
                onClick={() => setSelectedTicket(row)}
                className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold px-4 py-2 rounded-lg transition shadow-sm"
              >
                Lihat Detail
              </button>
            </div>
          );
        }

        return (
          <button
            onClick={() => setSelectedTicket(row)}
            className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold px-4 py-2 rounded-lg transition shadow-sm"
          >
            Lihat Detail
          </button>
        );
      },
    },
  ];

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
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
            placeholder="Cari keluhan..."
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
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="">Semua Kategori</option>
            <option value="Infrastruktur">Infrastruktur</option>
            <option value="Lingkungan">Lingkungan</option>
            <option value="Kesehatan">Kesehatan</option>
            <option value="Administrasi">Administrasi</option>
            <option value="Lainnya">Lainnya</option>
          </select>

          <select
            className="bg-slate-50 border border-slate-200 text-slate-600 text-sm rounded-lg px-4 py-2 focus:outline-none focus:border-slate-400 cursor-pointer hover:bg-slate-100 transition"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">Semua Status</option>
            <option value="Pending">Baru</option>
            <option value="Process">Dalam Proses</option>
            <option value="Done">Selesai</option>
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

      {selectedTicket && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header Modal */}
            <div className="p-6 border-b flex justify-between items-center bg-slate-50">
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Detail Laporan {selectedTicket.id}
                </h3>
                <p className="text-xs text-slate-500">
                  Diterima pada {selectedTicket.date}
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
                  "{selectedTicket.content}"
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
