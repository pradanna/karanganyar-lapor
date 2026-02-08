import React, { useEffect, useState } from "react";
import { FileText, Download, Calendar, Filter, Info } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
const ReportsPage = ({ setTitle, setDesc }) => {
  useEffect(() => {
    setTitle("Laporan Eksekutif");
    setDesc(
      "Generate laporan resmi dalam format PDF untuk keperluan rapat dan evaluasi.",
    );
  }, [setTitle, setDesc]);

  const generatePDF = () => {
    const doc = new jsPDF();
    const date = new Date().toLocaleDateString("id-ID");

    // --- 1. HEADER LAPORAN ---
    doc.setFontSize(18);
    doc.text('LAPORAN EKSEKUTIF PELAYANAN "LAPORKRA"', 105, 20, {
      align: "center",
    });

    doc.setFontSize(11);
    doc.setFont("", "normal");
    doc.text(`Periode: Februari 2026`, 105, 27, { align: "center" });
    doc.text(`Dicetak pada: ${date}`, 105, 33, { align: "center" });

    doc.setLineWidth(0.5);
    doc.line(20, 38, 190, 38); // Garis pemisah

    // --- 2. RINGKASAN KINERJA (REKAP ANGKA) ---
    doc.setFontSize(14);
    doc.setFont("", "bold");
    doc.text("I. RINGKASAN KINERJA", 20, 50);

    doc.setFontSize(11);
    doc.setFont("", "normal");
    const summaryData = [
      ["Total Laporan Masuk", ": 1.240 Laporan"],
      ["Laporan Selesai (Done)", ": 950 (76.6%)"],
      ["Dalam Proses", ": 190 (15.3%)"],
      ["Rata-rata Respon Admin", ": 15 Menit"],
      ["Rata-rata Respon OPD", ": 4.2 Jam"],
    ];

    autoTable(doc, {
      startY: 55,
      body: summaryData,
      theme: "plain",
      styles: { fontSize: 11, cellPadding: 1 },
      columnStyles: { 0: { fontStyle: "bold", width: 60 } },
    });

    // --- 3. TABEL KINERJA OPD (DATA UTAMA) ---
    doc.setFontSize(14);
    doc.setFont("", "bold");
    doc.text("II. RAPOR KINERJA OPD", 20, doc.lastAutoTable.finalY + 15);

    const tableColumn = ["Nama OPD", "Total", "Selesai", "Terlambat", "Skor"];
    const tableRows = [
      ["Satpol PP", "45", "45", "0", "98 (A)"],
      ["Dinas PUPR", "150", "80", "12", "75 (B)"],
      ["Dinas Perhubungan", "60", "20", "15", "45 (D)"],
      ["Kec. Tawangmangu", "30", "25", "2", "88 (A)"],
      ["Dinas Kesehatan", "110", "95", "4", "91 (A)"],
    ];

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: doc.lastAutoTable.finalY + 20,
      theme: "striped",
      headStyles: { fillStyle: [16, 185, 129] }, // Warna Emerald-600
    });

    // --- 4. INSIGHT AI (CATATAN STRATEGIS) ---
    const finalY = doc.lastAutoTable.finalY + 15;
    doc.setFontSize(14);
    doc.setFont("", "bold");
    doc.text("III. ANALISIS STRATEGIS (AI INSIGHT)", 20, finalY);

    doc.setFontSize(10);
    doc.setFont("", "normal");
    const insightText =
      "Berdasarkan analisis data bulan ini, terdapat lonjakan keluhan pada sektor Infrastruktur di wilayah Tawangmangu dan Ngargoyoso akibat cuaca ekstrem. Disarankan peningkatan koordinasi dengan OPD terkait untuk percepatan pengerjaan jalan sebelum memasuki puncak musim liburan.";

    // Memecah teks agar tidak keluar batas halaman
    const splitText = doc.splitTextToSize(insightText, 170);
    doc.text(splitText, 20, finalY + 7);

    // --- 5. FOOTER / TANDA TANGAN ---
    doc.text("Mengetahui,", 150, doc.internal.pageSize.height - 40);
    doc.text("Admin Utama Kominfo", 150, doc.internal.pageSize.height - 20);

    // SIMPAN PDF
    doc.save(`Laporan_LaporKra_Feb_2026.pdf`);
  };

  // State untuk melacak jenis laporan yang dipilih
  const [reportType, setReportType] = useState("Bulanan");

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <FileText className="text-emerald-600" size={20} />
              Konfigurasi Ekspor PDF
            </h3>
          </div>

          <div className="p-8 space-y-8">
            {/* 1. Pilih Jenis Laporan */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => setReportType("Mingguan")}
                className={`p-4 rounded-xl border-2 transition text-left ${reportType === "Mingguan" ? "border-emerald-500 bg-emerald-50" : "border-slate-100 hover:border-slate-200"}`}
              >
                <div
                  className={`w-8 h-8 rounded-lg mb-3 flex items-center justify-center ${reportType === "Mingguan" ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"}`}
                >
                  <Calendar size={18} />
                </div>
                <p className="font-bold text-slate-800 text-sm">
                  Laporan Mingguan
                </p>
                <p className="text-xs text-slate-500">7 Hari terakhir.</p>
              </button>

              <button
                onClick={() => setReportType("Bulanan")}
                className={`p-4 rounded-xl border-2 transition text-left ${reportType === "Bulanan" ? "border-emerald-500 bg-emerald-50" : "border-slate-100 hover:border-slate-200"}`}
              >
                <div
                  className={`w-8 h-8 rounded-lg mb-3 flex items-center justify-center ${reportType === "Bulanan" ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"}`}
                >
                  <FileText size={18} />
                </div>
                <p className="font-bold text-slate-800 text-sm">
                  Laporan Bulanan
                </p>
                <p className="text-xs text-slate-500">Bulan berjalan.</p>
              </button>

              <button
                onClick={() => setReportType("Custom")}
                className={`p-4 rounded-xl border-2 transition text-left ${reportType === "Custom" ? "border-emerald-500 bg-emerald-50" : "border-slate-100 hover:border-slate-200"}`}
              >
                <div
                  className={`w-8 h-8 rounded-lg mb-3 flex items-center justify-center ${reportType === "Custom" ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"}`}
                >
                  <Filter size={18} />
                </div>
                <p className="font-bold text-slate-800 text-sm">
                  Kustom Periode
                </p>
                <p className="text-xs text-slate-500">Atur tanggal sendiri.</p>
              </button>
            </div>

            {/* --- UPDATE: CONDITIONAL RENDERING --- */}
            {reportType === "Custom" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-slate-50 rounded-xl border border-slate-200 animate-fade-in">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Tanggal Mulai
                  </label>
                  <input
                    type="date"
                    className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Tanggal Selesai
                  </label>
                  <input
                    type="date"
                    className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-4 bg-blue-50 text-blue-700 rounded-xl border border-blue-100">
                <Info size={20} className="shrink-0" />
                <p className="text-sm">
                  Sistem akan otomatis merangkum data dari tanggal{" "}
                  <strong>
                    {reportType === "Mingguan"
                      ? "1 Feb 2026 - 8 Feb 2026"
                      : "1 Feb 2026 - 28 Feb 2026"}
                  </strong>
                  .
                </p>
              </div>
            )}

            {/* Checklist Konten (Tetap ada untuk semua jenis laporan) */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3">
                Konten Laporan
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <span className="text-sm text-slate-600">
                    Statistik Keluhan
                  </span>
                </label>
                <label className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <span className="text-sm text-slate-600">
                    Rapor Kinerja OPD
                  </span>
                </label>
              </div>
            </div>

            <button
              onClick={generatePDF}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg transition flex items-center justify-center gap-3"
            >
              <Download size={20} />
              Cetak Laporan {reportType}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
