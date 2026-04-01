// src/data.js
export const stats = [
  {
    title: "Total Keluhan",
    value: "1,240",
    trend: "+12%",
    trendUp: true, // true = naik (hijau), false = turun (merah)
    icon: "FileText",
    color: "blue",
  },
  {
    title: "Baru",
    value: "45",
    trend: "+5",
    trendUp: false, // merah karena keluhan numpuk itu buruk
    icon: "Clock",
    color: "orange",
  },
  {
    title: "Dikirim ke OPD",
    value: "15",
    trend: "+2",
    trendUp: true,
    icon: "Send",
    color: "indigo",
  },
  {
    title: "Sedang Dikerjakan",
    value: "28",
    trend: "Stabil",
    trendUp: true,
    icon: "Activity",
    color: "purple",
  },
  {
    title: "Selesai (Bulan Ini)",
    value: "856",
    trend: "+18%",
    trendUp: true,
    icon: "CheckCircle",
    color: "green",
  },
];

export const recentTickets = [
  {
    id: "#T-2024-001",
    user: "Budi (via WA)",
    problem: "Jalan Berlubang di Tasikmadu",
    status: "Pending",
    date: "10 Menit lalu",
  },
  {
    id: "#T-2024-002",
    user: "@karanganyar_info (IG)",
    problem: "Sampah Numpuk di Alun-Alun",
    status: "Process",
    date: "1 Jam lalu",
  },
  {
    id: "#T-2024-003",
    user: "Siti Aminah (Web)",
    problem: "Lampu PJU Mati Tawangmangu",
    status: "Done",
    date: "Kemarin",
  },
];

// ... (biarkan data stats dan recentTickets yang lama tetap ada) ...

// TAMBAHAN BARU: Data untuk Grafik Kategori
export const categoryStats = [
  { name: "Infrastruktur", value: 450, color: "#3b82f6" }, // Biru (Jalan, Jembatan)
  { name: "Lingkungan", value: 300, color: "#10b981" }, // Hijau (Sampah, Taman)
  { name: "Kesehatan", value: 200, color: "#ef4444" }, // Merah (RSUD, Puskesmas)
  { name: "Administrasi", value: 150, color: "#f59e0b" }, // Kuning (KTP, KK)
  { name: "Lainnya", value: 140, color: "#64748b" }, // Abu-abu
];

// TAMBAHAN BARU: Data untuk Grafik Sumber Laporan
export const sourceStats = [
  { name: "WhatsApp", value: 550, color: "#22c55e" }, // WA Green
  { name: "Instagram", value: 320, color: "#ec4899" }, // IG Pink
  { name: "Facebook", value: 210, color: "#3b82f6" }, // FB Blue
  { name: "Website", value: 160, color: "#6366f1" }, // Web Indigo
];
