import {
  Users,
  Activity,
  Star,
} from "lucide-react";

export default function VeterinarianStats({
  vets,
}) {
  const total = vets.length;

  const available =
    vets.filter(
      (v) => v.is_available
    ).length;

  const avgRating =
    vets.length > 0
      ? (
          vets.reduce(
            (sum, v) =>
              sum +
              Number(v.rating || 0),
            0
          ) / vets.length
        ).toFixed(1)
      : 0;

  const stats = [
    {
      title: "Veterinarians",
      value: total,
      icon: Users,
    },
    {
      title: "Available",
      value: available,
      icon: Activity,
    },
    {
      title: "Average Rating",
      value: avgRating,
      icon: Star,
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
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
              size={32}
              className="text-emerald-600"
            />
          </div>
        </div>
      ))}
    </div>
  );
}