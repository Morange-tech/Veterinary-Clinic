import { Star } from "lucide-react";
export default function RecentReviews({ reviews = [] }) {
  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-3 shadow-sm hover:shadow-md transition-all duration-300">
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Star size={24} className="text-yellow-500" />
        Recent Reviews
      </h2>

      {reviews.length === 0 ? (
        <div className="py-8 text-center">
          <Star size={32} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500 font-medium">No reviews yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-4 rounded-xl bg-gray-50 hover:bg-yellow-50 transition-all duration-300 border border-gray-100 group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {renderStars(review.rating)}
                  <span className="text-sm font-bold text-gray-900 ml-2">{review.rating}/5</span>
                </div>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{review.comment}</p>
              {review.author && <p className="text-xs text-gray-500 mt-2">— {review.author}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}