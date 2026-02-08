import React from "react";
import {
  Award,
  Timer,
  ThumbsUp,
  Target,
  BarChart3,
  ChevronRight,
} from "lucide-react";

const OPDReport = () => {
  const stats = [
    {
      label: "Skor Efisiensi",
      value: "92/100",
      icon: Target,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Rerata Respon",
      value: "1.4 Jam",
      icon: Timer,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      label: "Kepuasan Warga",
      value: "4.8/5.0",
      icon: ThumbsUp,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  return (
    <div className="p-8 pt-4">
      {/* Kartu Skor Utama */}
      <div className="bg-slate-900 rounded-[2rem] p-8 text-white mb-8 relative overflow-hidden shadow-2xl shadow-slate-200">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-2">
              Peringkat Kinerja Bulan Ini
            </h2>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <h1 className="text-6xl font-black text-white">A+</h1>
              <div className="h-12 w-[1px] bg-slate-700 hidden md:block"></div>
              <div>
                <p className="text-emerald-400 font-bold text-lg leading-tight italic">
                  "Sangat Memuaskan"
                </p>
                <p className="text-slate-400 text-sm">
                  Peringkat 2 dari 34 OPD
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl text-center border border-white/10">
              <p className="text-[10px] font-bold text-slate-300 uppercase mb-1">
                Tugas Selesai
              </p>
              <p className="text-2xl font-black">128</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl text-center border border-white/10">
              <p className="text-[10px] font-bold text-slate-300 uppercase mb-1">
                Target Bulanan
              </p>
              <p className="text-2xl font-black text-emerald-400">98%</p>
            </div>
          </div>
        </div>

        {/* Dekorasi Aksen */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px] -mr-32 -mt-32"></div>
      </div>

      {/* Grid Statistik Detail */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5"
          >
            <div
              className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center`}
            >
              <item.icon size={28} />
            </div>
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
                {item.label}
              </p>
              <h3 className="text-2xl font-black text-slate-800">
                {item.value}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Tabel Evaluasi Mingguan */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-black text-slate-800 flex items-center gap-2 italic">
            <BarChart3 size={20} className="text-blue-600" /> Tren Kinerja
            Mingguan
          </h3>
          <button className="text-xs font-bold text-blue-600 hover:underline">
            Download PDF
          </button>
        </div>
        <div className="p-0">
          {[
            { week: "Minggu ke-4 (Februari)", score: 94, status: "Naik 2%" },
            { week: "Minggu ke-3 (Februari)", score: 92, status: "Naik 5%" },
            { week: "Minggu ke-2 (Februari)", score: 87, status: "Turun 1%" },
          ].map((row, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-5 border-b border-slate-50 hover:bg-slate-50/50 transition-colors"
            >
              <p className="font-bold text-slate-700">{row.week}</p>
              <div className="flex items-center gap-4">
                <div className="w-32 bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full"
                    style={{ width: `${row.score}%` }}
                  ></div>
                </div>
                <span className="text-sm font-black text-slate-800">
                  {row.score}%
                </span>
                <ChevronRight size={16} className="text-slate-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OPDReport;
