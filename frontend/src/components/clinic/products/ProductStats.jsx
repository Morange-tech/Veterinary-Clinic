import {
  Package,
  Boxes,
  AlertTriangle,
  Tags,
} from "lucide-react";

export default function ProductStats({
  products,
}) {
  const total =
    products.length;

  const active =
    products.filter(
      (p) => p.is_active
    ).length;

  const lowStock =
    products.filter(
      (p) => p.stock <= 5
    ).length;

  const categories =
    new Set(
      products.map(
        (p) => p.category
      )
    ).size;

  const stats = [
    {
      title: "Products",
      value: total,
      icon: Package,
    },
    {
      title: "Active",
      value: active,
      icon: Boxes,
    },
    {
      title: "Low Stock",
      value: lowStock,
      icon: AlertTriangle,
    },
    {
      title: "Categories",
      value: categories,
      icon: Tags,
    },
  ];

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="
          bg-white
          rounded-3xl
          border
          p-6
        "
        >
          <div className="flex justify-between">
            <div>
              <p className="text-slate-500">
                {stat.title}
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {stat.value}
              </h2>
            </div>

            <stat.icon
              size={30}
              className="text-emerald-600"
            />
          </div>
        </div>
      ))}
    </div>
  );
}