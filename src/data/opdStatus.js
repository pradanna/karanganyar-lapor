// src/data/opdStatus.js

// 1. Data Ringkasan (Untuk Kartu di Halaman Depan)
export const opdSummaryData = [
  {
    id: 1,
    name: "Dinas PUPR",
    head: "Bpk. Supriadi",
    total: 150,
    completed: 80,
    process: 50,
    pending: 20,
    overdue: 12,
    score: 75,
    status: "warning",
  },
  {
    id: 2,
    name: "Dinas Lingkungan Hidup",
    head: "Ibu Hartini",
    total: 85,
    completed: 70,
    process: 10,
    pending: 5,
    overdue: 0,
    score: 92,
    status: "safe",
  },
  {
    id: 3,
    name: "Satpol PP",
    head: "Bpk. Joko",
    total: 45,
    completed: 40,
    process: 5,
    pending: 0,
    overdue: 0,
    score: 98,
    status: "safe",
  },
  {
    id: 4,
    name: "Dinas Perhubungan",
    head: "Bpk. Budi",
    total: 60,
    completed: 20,
    process: 30,
    pending: 10,
    overdue: 15,
    score: 45,
    status: "critical",
  },
];

// 2. Data Detail Pengerjaan (Khusus simulasi Dinas PUPR)
export const opdDetailTickets = [
  {
    id: "T-1001",
    issue: "Jalan Berlubang Tasikmadu",
    location: "Jl. Raya Papahan No. 45",
    reporter: "Budi Santoso",
    dateReported: "2023-10-20",
    deadline: "2023-10-23", // Deadline 3 hari setelah lapor
    status: "Process", // Sedang dikerjakan
    isOverdue: true, // SUDAH LEWAT (Sekarang tgl 26 misalnya)
    progressNote: "Tim sudah survey lokasi, menunggu material aspal turun.",
  },
  {
    id: "T-1005",
    issue: "Jembatan Gantung Goyang",
    location: "Desa Berjo, Ngargoyoso",
    reporter: "Siti Aminah",
    dateReported: "2023-10-24",
    deadline: "2023-10-31", // Deadline 7 hari (Berat)
    status: "Pending", // Belum disentuh
    isOverdue: false, // Masih aman
    progressNote: "Belum ada tindakan.",
  },
  {
    id: "T-0988",
    issue: "Drainase Mampet",
    location: "Pasar Tegalgede",
    reporter: "Ketua RT 05",
    dateReported: "2023-10-15",
    deadline: "2023-10-18",
    status: "Done",
    isOverdue: false,
    progressNote: "Selesai dibersihkan tim UPT Kebersihan. Foto terlampir.",
  },
  {
    id: "T-1008",
    issue: "Aspal Mengelupas",
    location: "Karangpandan",
    reporter: "Anonim",
    dateReported: "2023-10-10",
    deadline: "2023-10-13",
    status: "Process",
    isOverdue: true, // Merah!
    progressNote: "Kendala alat berat rusak.",
  },
];
