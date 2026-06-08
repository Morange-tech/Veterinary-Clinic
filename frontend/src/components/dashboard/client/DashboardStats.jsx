import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function DashboardStats({
  total = 0,
  pending = 0,
  approved = 0,
  cancelled = 0,
}) {
  const stats = [
    {
      title: "Total",
      value: total,
      icon: CalendarDays,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Pending",
      value: pending,
      icon: Clock3,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Approved",
      value: approved,
      icon: CheckCircle2,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Cancelled",
      value: cancelled,
      icon: XCircle,
      color: "bg-red-100 text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="
              bg-white
              rounded-2xl
              p-6
              shadow-sm
              border
              border-gray-100
              hover:shadow-lg
              transition-all
              duration-300
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">
                  {stat.title}
                </p>

                <h2 className="text-3xl font-bold mt-2 text-gray-800">
                  {stat.value}
                </h2>
              </div>

              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}
              >
                <Icon size={24} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}