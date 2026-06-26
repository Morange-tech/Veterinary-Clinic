import { TrendingUp, TrendingDown } from "lucide-react";

const bgColors = {
  teal: "bg-teal-100",
  blue: "bg-blue-100",
  amber: "bg-amber-100",
  purple: "bg-purple-100",
  pink: "bg-pink-100",
  emerald: "bg-emerald-100",
};

const iconColors = {
  teal: "text-teal-700",
  blue: "text-blue-700",
  amber: "text-amber-700",
  purple: "text-purple-700",
  pink: "text-pink-700",
  emerald: "text-emerald-700",
};

export default function StatCard({ icon, title, value, subtitle, trend, trendValue, bgColor }) {
  const Icon = icon;
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col gap-2">
      <div className={`${bgColors[bgColor]} w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center mb-1`}>
        <Icon className={`${iconColors[bgColor]} w-5 h-5 sm:w-6 sm:h-6`} strokeWidth={2} />
      </div>

      <p className="text-slate-500 text-xs font-medium leading-tight">{title}</p>

      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 leading-tight tracking-tight truncate">{value}</h3>

      {subtitle && <p className="text-slate-400 text-xs">{subtitle}</p>}

      {trend && (
        <div className={`flex items-center gap-1 text-xs font-semibold mt-0.5 ${trend === "up" ? "text-emerald-600" : "text-red-500"}`}>
          {trend === "up" ? <TrendingUp size={12} strokeWidth={2} /> : <TrendingDown size={12} strokeWidth={2} />}
          <span className="truncate">{trendValue}</span>
        </div>
      )}
    </div>
  );
}