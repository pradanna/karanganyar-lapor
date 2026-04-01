import React, { useEffect, useState } from "react";
import { notif } from "../../data/notifikasi";
import {
  Search,
  Filter,
  MessageCircle,
  Instagram,
  Facebook,
  Globe,
  Mail,
  User,
  Clock,
  Send,
  X,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Ban,
  Ticket,
  Target,
} from "lucide-react";

const Inbox = ({ setTitle, setDesc }) => {
  useEffect(() => {
    setTitle("Kotak Masuk");
    setDesc("Pusat notifikasi dan pesan masuk dari berbagai kanal pengaduan.");
  }, [setTitle, setDesc]);

  // State
  const [messages, setMessages] = useState(notif);
  const [filterSource, setFilterSource] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [customReplyTime, setCustomReplyTime] = useState("");
  const [isSpamModalOpen, setIsSpamModalOpen] = useState(false);

  // Helper Icon
  const getSourceIcon = (source) => {
    switch (source) {
      case "WhatsApp":
        return <MessageCircle size={18} className="text-green-600" />;
      case "Instagram":
        return <Instagram size={18} className="text-pink-600" />;
      case "Facebook":
        return <Facebook size={18} className="text-blue-600" />;
      default:
        return <Globe size={18} className="text-indigo-600" />;
    }
  };

  // Helper untuk format waktu
  const formatTimestamp = (isoString, full = false) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    if (full) {
      return date.toLocaleString("id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
      });
    }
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

  // Filter & Sort Logic
  const filteredMessages = messages
    .filter((msg) => {
      const matchSource =
        filterSource === "All" ? true : msg.source === filterSource;
      const matchSearch =
        msg.senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.messageContent.toLowerCase().includes(searchTerm.toLowerCase());
      const isNotSpam = msg.category !== "SPAM";
      return matchSource && matchSearch && isNotSpam;
    })
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  // Filter untuk pesan spam
  const spamMessages = messages
    .filter((msg) => msg.category === "SPAM")
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  // Handle open modal
  const handleOpenModal = (msg) => {
    setSelectedMessage(msg);
    setReplyText("");
    setCustomReplyTime("");
  };

  // Handle Reply
  const handleSendReply = () => {
    if (!replyText.trim()) return;

    let finalReplyTimestamp;
    let alertMessage;

    // Logika khusus untuk WhatsApp
    if (selectedMessage.source === "WhatsApp") {
      const phoneNumber = "628975050520"; // Nomor tujuan, format 62
      const encodedMessage = encodeURIComponent(replyText);
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

      // Buka WhatsApp di tab baru
      window.open(whatsappUrl, "_blank");

      finalReplyTimestamp = new Date().toISOString();
      alertMessage =
        "Membuka WhatsApp untuk mengirim balasan. Status pesan ini telah diperbarui.";
    } else {
      // Logika untuk sumber lain (Instagram, Facebook, dll)
      if (customReplyTime) {
        finalReplyTimestamp = new Date(customReplyTime).toISOString();
      } else {
        finalReplyTimestamp = new Date().toISOString();
      }
      alertMessage = "Balasan berhasil disimpan!";
    }

    // Update state secara umum setelah aksi di atas
    const updatedMessages = messages.map((msg) => {
      if (msg.id === selectedMessage.id) {
        return {
          ...msg,
          replyContent: replyText,
          replyTimestamp: finalReplyTimestamp,
          replyStatus: "Replied",
        };
      }
      return msg;
    });

    setMessages(updatedMessages);
    setSelectedMessage({
      ...selectedMessage,
      replyContent: replyText,
      replyTimestamp: finalReplyTimestamp,
      replyStatus: "Replied",
    });
    setReplyText("");
    setCustomReplyTime("");
    alert(alertMessage);
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-3 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Cari pengirim atau isi pesan..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <Filter size={18} className="text-slate-500" />
          <select
            className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg px-4 py-2.5 focus:outline-none cursor-pointer hover:bg-slate-100 transition w-full md:w-auto"
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
          >
            <option value="All">Semua Sumber</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
            <option value="Website">Website</option>
          </select>

          <div className="h-6 w-px bg-slate-200 hidden md:block"></div>

          <button
            onClick={() => setIsSpamModalOpen(true)}
            className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-red-600 transition-colors"
          >
            <Ban size={16} />
            <span>Lihat Spam ({spamMessages.length})</span>
          </button>
        </div>
      </div>

      {/* Message List */}
      <div className="space-y-3">
        {filteredMessages.length > 0 ? (
          filteredMessages.map((msg) => (
            <div
              key={msg.id}
              onClick={() => handleOpenModal(msg)}
              className={`group p-5 rounded-xl border transition-all cursor-pointer hover:shadow-md flex items-start gap-4 ${
                msg.replyStatus !== "Replied" && msg.category !== "SPAM"
                  ? "bg-white border-l-4 border-l-emerald-500 border-slate-200"
                  : "bg-slate-50 border-slate-200 opacity-90 hover:opacity-100"
              }`}
            >
              {/* Icon Source */}
              <div className="w-10 h-10 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-sm shrink-0">
                {getSourceIcon(msg.source)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4
                    className={`text-sm truncate font-bold ${
                      msg.replyStatus !== "Replied"
                        ? "text-slate-900"
                        : "text-slate-600"
                    }`}
                  >
                    {msg.senderName}
                  </h4>
                  <span className="text-xs text-slate-400 whitespace-nowrap flex items-center gap-1">
                    <Clock size={12} /> {formatTimestamp(msg.timestamp)}
                  </span>
                </div>
                <p
                  className={`text-sm line-clamp-1 ${
                    msg.replyStatus !== "Replied"
                      ? "text-slate-700"
                      : "text-slate-500"
                  }`}
                >
                  {msg.messageContent}
                </p>

                {/* Status Badge */}
                <div className="mt-2 flex items-center gap-2 flex-wrap">
                  {msg.replyStatus === "Replied" ? (
                    <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold flex items-center gap-1 w-fit">
                      <CheckCircle2 size={10} /> Dibalas
                    </span>
                  ) : (
                    <span className="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full font-bold flex items-center gap-1 w-fit">
                      <AlertCircle size={10} /> Belum dibalas
                    </span>
                  )}
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1 w-fit ${
                      msg.category === "Keluhan"
                        ? "bg-red-100 text-red-700"
                        : msg.category === "Pertanyaan"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {msg.category}
                  </span>
                  <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-bold flex items-center gap-1 w-fit">
                    {msg.status}
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 text-slate-400">
            <Mail size={48} className="mx-auto mb-4 opacity-20" />
            <p>Tidak ada pesan ditemukan.</p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                  <User size={20} className="text-slate-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">
                    {selectedMessage.senderName}
                  </h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    via {selectedMessage.source} •{" "}
                    {formatTimestamp(selectedMessage.timestamp)}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleOpenModal(null)}
                className="p-2 hover:bg-slate-200 rounded-full transition text-slate-400"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto">
              {/* Pesan User */}
              <div className="bg-slate-50 p-4 rounded-xl rounded-tl-none border border-slate-100 mb-4">
                <p className="text-slate-700 text-sm leading-relaxed">
                  "{selectedMessage.messageContent}"
                </p>
              </div>

              {/* Detail Tambahan */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2 text-slate-600">
                  <HelpCircle size={14} className="text-slate-400" />
                  <strong>Kategori:</strong>
                  <span>{selectedMessage.category}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <AlertCircle size={14} className="text-slate-400" />
                  <strong>Status:</strong>
                  <span>{selectedMessage.status}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Ticket size={14} className="text-slate-400" />
                  <strong>Tiket Terkait:</strong>
                  <span>{selectedMessage.ticketId || "N/A"}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Target size={14} className="text-slate-400" />
                  <strong>Lacak KPI:</strong>
                  <span>{selectedMessage.isKpiTrackable ? "Ya" : "Tidak"}</span>
                </div>
              </div>

              {/* Area Balasan */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Balasan Admin
                </h4>

                {selectedMessage.replyContent ? (
                  <div className="bg-emerald-50 p-4 rounded-xl rounded-tr-none border border-emerald-100">
                    <p className="text-emerald-800 text-sm font-medium">
                      {selectedMessage.replyContent}
                    </p>
                    <p className="text-[10px] text-emerald-600 mt-2 text-right">
                      Dikirim:{" "}
                      {formatTimestamp(selectedMessage.replyTimestamp, true)}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="p-3 bg-orange-50 text-orange-700 text-xs rounded-lg border border-orange-100 flex items-center gap-2">
                      <AlertCircle size={14} />
                      <span>Pesan ini belum dibalas.</span>
                    </div>

                    {/* Input Waktu Balas Manual (untuk non-WA) */}
                    {selectedMessage.source !== "WhatsApp" && (
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1">
                          Waktu Balas (Opsional)
                        </label>
                        <input
                          type="datetime-local"
                          value={customReplyTime}
                          onChange={(e) => setCustomReplyTime(e.target.value)}
                          className="w-full p-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                      </div>
                    )}

                    <textarea
                      className="w-full p-3 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none resize-none h-32"
                      placeholder="Tulis balasan Anda di sini..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                    ></textarea>

                    <button
                      onClick={handleSendReply}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-200"
                    >
                      <Send size={16} />
                      {selectedMessage.source === "WhatsApp"
                        ? "Kirim Balasan"
                        : "Simpan Balasan"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Spam Modal */}
      {isSpamModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 border border-red-200 flex items-center justify-center">
                  <Ban size={20} className="text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">
                    Pesan Spam Terdeteksi
                  </h3>
                  <p className="text-xs text-slate-500">
                    {spamMessages.length} pesan telah difilter otomatis.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsSpamModalOpen(false)}
                className="p-2 hover:bg-slate-200 rounded-full transition text-slate-400"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-3">
              {spamMessages.length > 0 ? (
                spamMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/50"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-sm font-bold text-slate-700">
                        {msg.senderName}
                      </h4>
                      <span className="text-xs text-slate-400 whitespace-nowrap flex items-center gap-1">
                        <Clock size={12} /> {formatTimestamp(msg.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 line-clamp-2">
                      {msg.messageContent}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-slate-400">
                  <p>Tidak ada pesan spam.</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 text-right">
              <button
                onClick={() => setIsSpamModalOpen(false)}
                className="px-4 py-2 text-sm font-bold text-slate-600 bg-slate-200 hover:bg-slate-300 rounded-lg transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inbox;
