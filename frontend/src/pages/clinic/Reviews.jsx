import { useEffect, useState } from "react";

import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";

import ReviewStats from "../../components/clinic/reviews/ReviewStats";

import ReviewDetailsModal from "../../components/clinic/reviews/ReviewDetailsModal";

import { getReviews } from "../../api/clinic/reviewApi";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");
  const [selectedReview, setSelectedReview] = useState(null);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    const data = await getReviews();
    setReviews(data);
  };

  const filtered = reviews.filter((review) => {
    const matchesSearch =
      review.comment
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      review.customer_name
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchesRating =
      !ratingFilter ||
      review.rating === Number(ratingFilter);

    return matchesSearch && matchesRating;
  });

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Reviews
        </h1>

        <p className="text-slate-500">
          Customer feedback and ratings
        </p>
      </div>

      <div className="space-y-6">

        <ReviewStats reviews={reviews} />

        <div className="bg-white border rounded-3xl p-5 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search reviews..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="flex-1 border rounded-xl p-3"
          />

          <select
            value={ratingFilter}
            onChange={(e) =>
              setRatingFilter(e.target.value)
            }
            className="border rounded-xl p-3"
          >
            <option value="">
              All Ratings
            </option>

            <option value="5">
              5 Stars
            </option>

            <option value="4">
              4 Stars
            </option>

            <option value="3">
              3 Stars
            </option>

            <option value="2">
              2 Stars
            </option>

            <option value="1">
              1 Star
            </option>
          </select>
        </div>

        <div className="bg-white rounded-3xl border overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-4">
                  Customer
                </th>

                <th className="text-left p-4">
                  Rating
                </th>

                <th className="text-left p-4">
                  Comment
                </th>

                <th className="text-left p-4">
                  Date
                </th>
                
                <th className="text-left p-4">
                  Visibility
                </th>

                <th className="text-left p-4">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((review) => (
                <tr
                  key={review.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {review.customer_name}
                  </td>

                  <td className="p-4">
                    ⭐ {review.rating}/5
                  </td>

                  <td className="p-4 max-w-sm truncate">
                    {review.comment}
                  </td>

                  <td className="p-4">
                    {new Date(
                      review.created_at
                    ).toLocaleDateString()}
                  </td>
                  
                  <td className="p-4">
                    {review.is_visible ? <span className="font-medium text-emerald-700">Visible</span> : <span className="text-gray-400">Hidden</span>}
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        setSelectedReview(
                          review
                        )
                      }
                      className="
                      bg-emerald-50
                      text-emerald-700
                      px-4 py-2
                      rounded-xl
                    "
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      <ReviewDetailsModal
        isOpen={!!selectedReview}
        review={selectedReview}
        onClose={() =>
          setSelectedReview(null)
        }
      />
    </DashboardLayout>
  );
}