import React from "react";
import {
  FileText,
  Clock,
  Activity,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Send,
} from "lucide-react";

// Mapping string icon ke komponen Lucide
const iconMap = {
  FileText: FileText,
  Clock: Clock,
  Activity: Activity,
  CheckCircle: CheckCircle,
  Send: Send,
};

// Mapping warna background icon
const colorMap = {
  blue: "bg-blue-100 text-blue-600",
  orange: "bg-orange-100 text-orange-600",
  purple: "bg-purple-100 text-purple-600",
  green: "bg-emerald-100 text-emerald-600",
  indigo: "bg-indigo-100 text-indigo-600",
};

const StatsCard = ({ title, value, trend, trendUp, icon, color }) => {
  const IconComponent = iconMap[icon];

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${colorMap[color]}`}>
          <IconComponent size={24} />
        </div>
      </div>

      {/* Bagian Trend (Naik/Turun) */}
      <div className="mt-4 flex items-center gap-2">
        <span
          className={`flex items-center text-xs font-medium ${trendUp ? "text-emerald-600" : "text-red-500"}`}
        >
          {trendUp ? (
            <TrendingUp size={14} className="mr-1" />
          ) : (
            <TrendingDown size={14} className="mr-1" />
          )}
          {trend}
        </span>
        <span className="text-xs text-slate-400">dari periode lalu</span>
      </div>
    </div>
  );
};

export default StatsCard;
