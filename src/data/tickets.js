export const ticketsData = [
  {
    id: "TCK-001",
    source: "WhatsApp",
    content:
      "Lapor pak, jalan di depan pasar Tawangmangu longsor sedikit, bahaya buat motor.",
    category: "Infrastruktur",
    location: "Kec. Tawangmangu",
    status: "Pending",
    date: "2026-02-01 08:00",
    similarTo: { id: "CLUSTER-001", topic: "Longsor Jalur Tawangmangu" },
  },
  {
    id: "TCK-002",
    source: "Instagram",
    content:
      "Min, tolong tertibkan pengamen di lampu merah Papahan, maksa minta uang.",
    category: "Ketertiban",
    location: "Kec. Tasikmadu",
    status: "Process",
    date: "2026-02-01 09:30",
    similarTo: null,
  },
  {
    id: "TCK-003",
    source: "Website",
    content: "Permohonan KTP saya sudah 2 minggu belum jadi, bagaimana ini?",
    category: "Administrasi",
    location: "Kec. Karanganyar",
    status: "Done",
    date: "2026-01-30 14:00",
    similarTo: null,
  },
  {
    id: "TCK-004",
    source: "Facebook",
    content:
      "Sampah di sungai jembatan jurug bau sekali, tolong dibersihkan min.",
    category: "Lingkungan",
    location: "Kec. Jaten",
    status: "Pending",
    date: "2026-01-31 10:00",
    similarTo: null,
  },
  {
    id: "TCK-005",
    source: "WhatsApp",
    content:
      "Lampu PJU di jalan lawu mati total dari perempatan papahan sampai depan rsud.",
    category: "Infrastruktur",
    location: "Kec. Karanganyar",
    status: "Process",
    date: "2026-01-28 19:00",
    similarTo: { id: "CLUSTER-005", topic: "Perbaikan PJU Jl. Lawu" },
  },
  // Data Tambahan Otomatis (Variatif)
  ...Array.from({ length: 25 }).map((_, i) => {
    const categories = [
      "Infrastruktur",
      "Lingkungan",
      "Ketertiban",
      "Administrasi",
      "Kesehatan",
    ];
    const locations = [
      "Kec. Karangpandan",
      "Kec. Ngargoyoso",
      "Kec. Jumantono",
      "Kec. Matesih",
      "Kec. Kebakkramat",
      "Kec. Colomadu",
    ];
    const sources = ["WhatsApp", "Instagram", "Facebook", "Website"];
    const problems = [
      "Jalan berlubang cukup dalam di dekat balai desa.",
      "Penumpukan sampah liar di pinggir jalan raya.",
      "Air PDAM mati sudah dari pagi tadi mohon dicek.",
      "Banyak pedagang kaki lima memakai trotoar untuk berjualan.",
      "Antrian puskesmas sangat lama dan tidak tertata.",
      "Mohon perbaikan saluran drainase yang mampet saat hujan.",
    ];

    const cat = categories[i % categories.length];
    const loc = locations[i % locations.length];

    return {
      id: `TCK-0${i + 6}`,
      source: sources[i % sources.length],
      content: problems[i % problems.length],
      category: cat,
      location: loc,
      status: i % 5 === 0 ? "Done" : i % 3 === 0 ? "Process" : "Pending",
      date: `2026-01-${25 - (i % 10)} 12:00`,
      // Simulasi AI Duplicate Detection untuk beberapa data saja
      similarTo:
        i === 4 || i === 9
          ? { id: "CLUSTER-010", topic: "Drainase Kota" }
          : null,
    };
  }),
];
