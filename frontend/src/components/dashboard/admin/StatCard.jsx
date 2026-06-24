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
  teal: "text-teal-600",
  blue: "text-blue-600",
  amber: "text-amber-600",
  purple: "text-purple-600",
  pink: "text-pink-600",
  emerald: "text-emerald-600",
};

export default function StatCard({ icon: Icon, title, value, subtitle, trend, trendValue, bgColor }) {
  return (
    <div className="bg-white rounded-2xl p-3 sm:p-4 md:p-5 border border-gray-100 hover:shadow-md transition-all duration-300 flex flex-col gap-1 sm:gap-2">
      {/* Icon */}
      <div className={`${bgColors[bgColor]} w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-2xl flex items-center justify-center mb-1`}>
        <Icon className={`${iconColors[bgColor]} w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6`} />
      </div>

      {/* Title */}
      <p className="text-gray-500 text-[10px] sm:text-xs font-medium leading-tight">{title}</p>

      {/* Value */}
      <h3 className="text-base sm:text-xl md:text-2xl font-bold text-gray-900 leading-tight truncate">{value}</h3>

      {/* Subtitle */}
      {subtitle && <p className="text-gray-400 text-[10px] sm:text-xs">{subtitle}</p>}

      {/* Trend */}
      {trend && (
        <div className={`flex items-center gap-1 text-[10px] sm:text-xs font-semibold mt-1 ${trend === "up" ? "text-emerald-600" : "text-red-500"}`}>
          {trend === "up" ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          <span className="truncate">{trendValue}</span>
        </div>
      )}
    </div>
  );
}