import { Star } from "lucide-react";
export default function RecentReviews({ reviews = [] }) {
  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={14}
            strokeWidth={2}
            className={i < rating ? "fill-amber-400 text-amber-400" : "text-slate-300"}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200">
      <div className="flex items-center gap-2 mb-5">
        <div className="p-2 rounded-lg bg-amber-100 text-amber-600">
          <Star size={20} strokeWidth={2} />
        </div>
        <h2 className="text-lg font-semibold text-slate-900">Recent Reviews</h2>
      </div>

      {reviews.length === 0 ? (
        <div className="py-10 text-center">
          <Star size={32} className="mx-auto text-slate-300 mb-3" strokeWidth={1.5} />
          <p className="text-slate-500 font-medium text-sm">No reviews yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-4 rounded-xl bg-slate-50 hover:bg-amber-50 transition-all duration-200 border border-slate-100 group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {renderStars(review.rating)}
                  <span className="text-sm font-bold text-slate-900 ml-1">{review.rating}/5</span>
                </div>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed">{review.comment}</p>
              {review.author && <p className="text-xs text-slate-500 mt-2">— {review.author}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}