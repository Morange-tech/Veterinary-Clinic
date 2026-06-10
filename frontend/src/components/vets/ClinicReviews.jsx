import { Star } from "lucide-react";

export default function ClinicReviews({
  reviews = [],
}) {
  if (reviews.length === 0) {
    return (
      <div className="mt-12">
        <h2 className="text-3xl font-bold mb-6">
          Client Reviews
        </h2>

        <div className="bg-white border rounded-3xl p-8 text-center">
          <p className="text-slate-500">
            No reviews yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-12">
      <h2 className="text-3xl font-bold mb-6">
        Client Reviews
      </h2>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="
              bg-white
              border
              rounded-3xl
              p-6
            "
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold">
                {review.author}
              </h3>

              <div className="flex">
                {Array.from({
                  length: review.rating,
                }).map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    className="
                      text-amber-500
                      fill-amber-500
                    "
                  />
                ))}
              </div>
            </div>

            <p className="text-slate-600">
              {review.comment}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}