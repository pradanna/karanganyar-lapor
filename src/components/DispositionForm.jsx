import React, { useState, useEffect } from "react";
import {
  Building2,
  ChevronRight,
  Clock,
  MapPin,
  Send,
  Sparkles,
  X,
} from "lucide-react";

const DispositionForm = ({
  isOpen,
  onClose,
  onSubmit,
  issueTopic,
  issueLocation,
  reportCount,
}) => {
  const [selectedOPD, setSelectedOPD] = useState("");
  const [deadline, setDeadline] = useState("");
  const [instructions, setInstructions] = useState("");

  // AI Suggestion Logic
  useEffect(() => {
    if (issueTopic) {
      const topic = issueTopic.toLowerCase();
      let aiSuggestion = "";

      if (topic.includes("jalan") || topic.includes("jembatan")) {
        aiSuggestion = "Dinas PUPR";
      } else if (topic.includes("sampah") || topic.includes("sungai")) {
        aiSuggestion = "Dinas Lingkungan Hidup";
      } else if (topic.includes("lampu") || topic.includes("pju")) {
        aiSuggestion = "Dinas Perhubungan";
      } else if (topic.includes("parkir") || topic.includes("pungli")) {
        aiSuggestion = "Dinas Perhubungan";
      } else if (topic.includes("pdam") || topic.includes("air")) {
        aiSuggestion = "PDAM Tirta Lawu";
      } else {
        aiSuggestion = "Satpol PP"; // Default fallback
      }
      setSelectedOPD(aiSuggestion);
    }
  }, [issueTopic]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      opd: selectedOPD,
      deadline,
      instructions,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl z-10 overflow-hidden animate-in zoom-in-95 duration-200">
        <form onSubmit={handleSubmit}>
          {/* Header Modal */}
          <div className="bg-slate-50 p-6 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Building2 className="text-emerald-600" />
                Buat Tiket & Disposisi
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Tentukan penanggung jawab untuk menangani isu ini.
              </p>
            </div>
            <button type="button" onClick={onClose}>
              <X size={20} className="text-slate-400 hover:text-slate-600" />
            </button>
          </div>

          <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
            {/* Review Isu Singkat */}
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <span className="text-xs font-bold text-slate-500 uppercase">
                Isu Terpilih ({reportCount} Laporan)
              </span>
              <p className="font-bold text-slate-800">{issueTopic}</p>
              {issueLocation && (
                <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                  <MapPin size={14} />
                  <span>Lokasi terdeteksi: {issueLocation}</span>
                </div>
              )}
            </div>

            {/* Form Pemilihan OPD */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Target Disposisi (OPD)
              </label>
              <div className="relative">
                <select
                  className="w-full p-3 pl-4 pr-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none appearance-none bg-white text-slate-800 font-medium"
                  value={selectedOPD}
                  onChange={(e) => setSelectedOPD(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    -- Pilih Dinas --
                  </option>
                  <option value="Dinas PUPR">Dinas PUPR</option>
                  <option value="Dinas Lingkungan Hidup">
                    Dinas Lingkungan Hidup
                  </option>
                  <option value="Dinas Perhubungan">Dinas Perhubungan</option>
                  <option value="Satpol PP">Satpol PP</option>
                  <option value="PDAM Tirta Lawu">PDAM Tirta Lawu</option>
                  <option value="Diskominfo">Diskominfo</option>
                </select>
                <div className="absolute right-3 top-3.5 pointer-events-none text-slate-400">
                  <ChevronRight size={20} className="rotate-90" />
                </div>
              </div>
              <div className="mt-2 flex items-start gap-2">
                <Sparkles size={16} className="text-purple-600 mt-0.5" />
                <p className="text-xs text-purple-700 font-medium">
                  AI merekomendasikan <strong>{selectedOPD}</strong>.
                </p>
              </div>
            </div>

            {/* Batas Waktu (Deadline) */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <Clock size={16} className="text-slate-500" />
                Batas Waktu Pengerjaan (Deadline)
              </label>
              <input
                type="date"
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-slate-700 font-medium cursor-pointer"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
              />
            </div>

            {/* Catatan Tambahan */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Instruksi Khusus (Opsional)
              </label>
              <textarea
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none h-24 text-sm"
                placeholder="Contoh: Tolong prioritaskan karena jalur utama..."
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
              ></textarea>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-600 font-bold text-sm hover:bg-slate-100 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 shadow-lg shadow-emerald-500/30 flex items-center gap-2 transition transform active:scale-95"
            >
              <Send size={16} />
              Kirim Perintah Kerja
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DispositionForm;
