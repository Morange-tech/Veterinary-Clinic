import { ShoppingBag, Clock3, Wallet, CheckCircle } from "lucide-react";

export default function OrderStats({ orders }) {
  const revenue = orders
    .filter((o) => o.status === "COMPLETED")
    .reduce((sum, o) => sum + Number(o.total_amount), 0);

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Pending",
      value: orders.filter((o) => o.status === "PENDING").length,
      icon: Clock3,
      color: "text-amber-600",
      bg: "bg-amber-100",
    },
    {
      title: "Revenue",
      value: `FCFA ${revenue.toLocaleString()}`,
      icon: Wallet,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
    {
      title: "Completed",
      value: orders.filter((o) => o.status === "COMPLETED").length,
      icon: CheckCircle,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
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