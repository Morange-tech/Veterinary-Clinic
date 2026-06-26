import { MessageSquare, Star, ThumbsUp, ThumbsDown } from "lucide-react";

export default function ReviewStats({ reviews }) {
  const average =
    reviews.length > 0
      ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
      : 0;

  const stats = [
    {
      title: "Reviews",
      value: reviews.length,
      icon: MessageSquare,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
    {
      title: "Average Rating",
      value: average,
      icon: Star,
      color: "text-amber-600",
      bg: "bg-amber-100",
    },
    {
      title: "Positive",
      value: reviews.filter((r) => r.rating >= 4).length,
      icon: ThumbsUp,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Negative",
      value: reviews.filter((r) => r.rating <= 2).length,
      icon: ThumbsDown,
      color: "text-red-600",
      bg: "bg-red-100",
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