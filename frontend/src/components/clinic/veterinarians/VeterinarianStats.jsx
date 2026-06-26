import { Users, Activity, Star } from "lucide-react";

export default function VeterinarianStats({ vets }) {
  const total = vets.length;
  const available = vets.filter((v) => v.is_available).length;
  const avgRating =
    vets.length > 0
      ? (vets.reduce((sum, v) => sum + Number(v.rating || 0), 0) / vets.length).toFixed(1)
      : 0;

  const stats = [
    {
      title: "Veterinarians",
      value: total,
      icon: Users,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
    {
      title: "Available",
      value: available,
      icon: Activity,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Average Rating",
      value: avgRating,
      icon: Star,
      color: "text-amber-600",
      bg: "bg-amber-100",
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.title}
            className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                  {stat.title}
                </p>
                <h2 className="text-3xl font-bold text-slate-900 mt-2 tracking-tight">
                  {stat.value}
                </h2>
              </div>
              <div className={`p-2.5 rounded-xl ${stat.bg}`}>
                <Icon size={24} className={stat.color} strokeWidth={2} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}