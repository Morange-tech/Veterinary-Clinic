import { Package, Boxes, AlertTriangle, Tags } from "lucide-react";

export default function ProductStats({ products }) {
  const total = products.length;
  const active = products.filter((p) => p.is_active).length;
  const lowStock = products.filter((p) => p.stock <= 5).length;
  const categories = new Set(products.map((p) => p.category)).size;

  const stats = [
    {
      title: "Products",
      value: total,
      icon: Package,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
    {
      title: "Active",
      value: active,
      icon: Boxes,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Low Stock",
      value: lowStock,
      icon: AlertTriangle,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    {
      title: "Categories",
      value: categories,
      icon: Tags,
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