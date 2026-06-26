export default function StatsCard({ title, value, icon: Icon, color = "text-emerald-600" }) {
  const bgColor =
    color === "text-emerald-600"
      ? "bg-emerald-100"
      : color === "text-blue-600"
      ? "bg-blue-100"
      : color === "text-orange-600"
      ? "bg-orange-100"
      : color === "text-green-600"
      ? "bg-green-100"
      : "bg-slate-100";

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200 group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{title}</p>
          <h2 className="text-2xl font-bold text-slate-900 mt-3 tracking-tight">{value}</h2>
        </div>
        <div className={`p-2.5 rounded-xl ${bgColor} group-hover:scale-110 transition-transform duration-200`}>
          <Icon size={28} className={color} strokeWidth={2} />
        </div>
      </div>
    </div>
  );
}
