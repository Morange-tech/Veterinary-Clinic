export default function AppointmentStats({ stats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {Array.isArray(stats) &&
      stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition"
          >
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.bg}`}
            >
              <Icon className={item.color} size={28} />
            </div>

            <h3 className="text-3xl font-bold mt-5">
              {item.value}
            </h3>

            <p className="text-slate-500 mt-1">
              {item.title}
            </p>
          </div>
        );
      })}
    </div>
  );
}