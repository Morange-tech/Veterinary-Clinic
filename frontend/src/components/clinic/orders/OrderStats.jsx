import {
  ShoppingBag,
  Clock3,
  Wallet,
  CheckCircle,
} from "lucide-react";

export default function OrderStats({
  orders,
}) {
  const revenue = orders
    .filter(
      (o) =>
        o.status === "COMPLETED"
    )
    .reduce(
      (sum, o) =>
        sum +
        Number(o.total_amount),
      0
    );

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
      value: orders.filter(
        (o) =>
          o.status ===
          "PENDING"
      ).length,
      icon: Clock3,
      color: "text-yellow-600",
      bg: "bg-yellow-100",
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
      value: orders.filter(
        (o) =>
          o.status ===
          "COMPLETED"
      ).length,
      icon: CheckCircle,
      color: "text-purple-600",
      bg: "bg-purple-100",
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
            shadow-sm
            hover:shadow-lg
            transition-all
          "
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm">
                {stat.title}
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {stat.value}
              </h2>
            </div>

            <div
              className={`
                ${stat.bg}
                p-3
                rounded-2xl
              `}
            >
              <stat.icon
                size={24}
                className={stat.color}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}