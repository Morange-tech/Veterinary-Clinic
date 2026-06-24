import {
  MessageSquare,
  Star,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";

export default function ReviewStats({
  reviews,
}) {
  const average =
    reviews.length > 0
      ? (
          reviews.reduce(
            (sum, review) =>
              sum + review.rating,
            0
          ) / reviews.length
        ).toFixed(1)
      : 0;

  const stats = [
    {
      title: "Reviews",
      value: reviews.length,
      icon: MessageSquare,
    },

    {
      title: "Average Rating",
      value: average,
      icon: Star,
    },

    {
      title: "Positive",
      value: reviews.filter(
        (r) => r.rating >= 4
      ).length,
      icon: ThumbsUp,
    },

    {
      title: "Negative",
      value: reviews.filter(
        (r) => r.rating <= 2
      ).length,
      icon: ThumbsDown,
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