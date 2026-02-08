import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, ArrowRight, ShieldCheck } from "lucide-react";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Logic Sederhana untuk Presentasi
    if (username.toLowerCase() === "admin") {
      navigate("/admin");
    } else if (username.toLowerCase().startsWith("opd")) {
      navigate("/opd");
    } else {
      alert(
        'Username tidak dikenal. Gunakan "admin" atau "opd_dinas" untuk simulasi.',
      );
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image dengan Overlay Blur */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1577493322601-3ae7ee41ee30?q=80&w=2000&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"></div>
      </div>

      {/* Flying Card */}
      <div className="relative z-10 w-full max-w-md p-4 animate-in fade-in zoom-in duration-700">
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          {/* Header Card */}
          <div className="p-8 pb-0 text-center">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-emerald-500/30 rotate-3 transition-transform hover:rotate-0">
              <ShieldCheck size={32} className="text-white" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
              LaporKra!
            </h2>
            <p className="text-slate-500 text-sm mt-1 uppercase tracking-widest font-bold">
              Smart City Karanganyar
            </p>
          </div>

          {/* Form Login */}
          <form onSubmit={handleLogin} className="p-8 space-y-5">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">
                Username
              </label>
              <div className="relative mt-1">
                <User
                  className="absolute left-3 top-3 text-slate-400"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="admin / opd_dinas"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition text-sm font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">
                Password
              </label>
              <div className="relative mt-1">
                <Lock
                  className="absolute left-3 top-3 text-slate-400"
                  size={18}
                />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition text-sm font-medium"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              Masuk ke Dashboard
              <ArrowRight size={18} />
            </button>
          </form>

          {/* Footer Card */}
          <div className="p-6 bg-slate-50/50 border-t border-slate-100 text-center">
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">
              &copy; 2026 Pemerintah Kabupaten Karanganyar
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
