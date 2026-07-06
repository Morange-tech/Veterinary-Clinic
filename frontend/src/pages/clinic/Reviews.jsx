import { useEffect, useState } from "react";

import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";

import ReviewStats from "../../components/clinic/reviews/ReviewStats";

import ReviewDetailsModal from "../../components/clinic/reviews/ReviewDetailsModal";

import { getReviews, hideReview, showReview } from "../../api/clinic/reviewApi";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");
  const [selectedReview, setSelectedReview] = useState(null);

  const fetchReviews = async () => {
    const data = await getReviews();
    setReviews(data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleHide = async (id) => {
    await hideReview(id);
    setSelectedReview(null);
    await fetchReviews();
  };

  const handleShow = async (id) => {
    await showReview(id);
    setSelectedReview(null);
    await fetchReviews();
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
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Reviews</h1>
        <p className="text-slate-500 mt-1">Customer feedback and ratings</p>
      </div>

      <div className="space-y-6">
        <ReviewStats reviews={reviews} />

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              placeholder="Search reviews..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200"
            />
          </div>

          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200 md:w-44"
          >
            <option value="">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 text-left border-b border-slate-100">
                  <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Customer</th>
                  <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Rating</th>
                  <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Comment</th>
                  <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Date</th>
                  <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Visibility</th>
                  <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-12 text-center">
                      <p className="text-slate-500 font-medium text-sm">No reviews found</p>
                      <p className="text-slate-400 text-xs mt-1">Try adjusting your search or filters</p>
                    </td>
                  </tr>
                ) : (
                  filtered.map((review) => (
                    <tr
                      key={review.id}
                      className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors duration-200"
                    >
                      <td className="p-4 font-semibold text-slate-900">{review.customer_name}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-semibold text-slate-900">{review.rating}</span>
                          <span className="text-amber-400">★</span>
                        </div>
                      </td>
                      <td className="p-4 max-w-sm">
                        <p className="text-sm text-slate-600 truncate">{review.comment}</p>
                      </td>
                      <td className="p-4 text-sm text-slate-600">
                        {review.created_at ? new Date(review.created_at).toLocaleDateString() : "—"}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            review.is_visible ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {review.is_visible ? "Visible" : "Hidden"}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => setSelectedReview(review)}
                          className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg px-2 py-1"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ReviewDetailsModal
        key={selectedReview ? `review-${selectedReview.id}` : "new-review"}
        isOpen={!!selectedReview}
        review={selectedReview}
        onClose={() => setSelectedReview(null)}
        onHide={handleHide}
        onShow={handleShow}
      />
    </DashboardLayout>
  );
}