
export default function StatsCard({ title, value, icon: Icon, color = "text-emerald-600" }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 h-30 hover:shadow-lg transition-all duration-300 group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">{title}</p>
          <h2 className="text-2xl font-bold text-gray-900 mt-3">{value}</h2>
        </div>
        <div className={`p-2 rounded-xl ${color === "text-emerald-600" ? "bg-emerald-100" : "bg-blue-100"} group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={32} className={color} />
        </div>
      </div>
    </div>
  );
}
