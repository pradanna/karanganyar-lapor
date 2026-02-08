// src/data/analytics.js

// 1. Data Tren Harian (Grafik Garis/Area)
export const trendData = [
  { name: "Sen", total: 40, selesai: 24 },
  { name: "Sel", total: 30, selesai: 13 },
  { name: "Rab", total: 20, selesai: 58 },
  { name: "Kam", total: 27, selesai: 39 },
  { name: "Jum", total: 18, selesai: 48 },
  { name: "Sab", total: 23, selesai: 38 },
  { name: "Min", total: 34, selesai: 43 },
];

// 2. Data Kategori (Grafik Batang)
export const categoryRank = [
  { name: "Infrastruktur", count: 450, color: "#3b82f6" },
  { name: "Lingkungan", count: 320, color: "#10b981" },
  { name: "Administrasi", count: 210, color: "#f59e0b" },
  { name: "Kesehatan", count: 150, color: "#ef4444" },
  { name: "Lainnya", count: 90, color: "#64748b" },
];

// 3. Isu Paling Panas (AI Clustering)
export const trendingIssues = [
  {
    id: 1,
    topic: "Jalan Berlubang Tasikmadu",
    summary:
      "Terdeteksi lonjakan laporan kerusakan aspal di Jl. Raya Papahan akibat hujan deras.",
    count: 42,
    urgency: "High",
    keywords: ["lubang", "banjir", "macet", "kecelakaan"],
    prediction:
      "Berpotensi menyebabkan kemacetan total jika tidak ditangani dalam 24 jam.",
  },
  {
    id: 2,
    topic: "Penumpukan Sampah Pasar",
    summary:
      "Laporan bau menyengat dan sampah meluber ke jalan di area Pasar Tawangmangu.",
    count: 28,
    urgency: "Medium",
    keywords: ["bau", "sampah", "lalat"],
    prediction: "Resiko wabah penyakit ringan.",
  },
  {
    id: 3,
    topic: "Lampu PJU Padam",
    summary: "Area Flyover Palur gelap total, rawan kejahatan malam hari.",
    count: 15,
    urgency: "High",
    keywords: ["gelap", "lampu", "begal"],
    prediction: "Rawan kecelakaan dan kriminalitas.",
  },
];
