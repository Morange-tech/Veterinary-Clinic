export default function ReviewDetailsModal({
  isOpen,
  review,
  onClose,
}) {
  if (!isOpen || !review)
    return null;

  return (
    <div   className=" fixed inset-0 bg-black/40 flex items-center justify-center z-50 "
    >
      <div className="bg-white rounded-3xl p-8 w-full max-w-xl"
      >
        <h2 className="text-3xl font-bold mb-6">
          Review Details
        </h2>

        <div className="space-y-5">

          <div>
            <p className="text-slate-500 text-sm">
              Customer
            </p>

            <p className="font-semibold">
              {review.customer_name}
            </p>
          </div>

          <div>
            <p className="text-slate-500 text-sm">
              Rating
            </p>

            <p className="font-semibold">
              ⭐ {review.rating}/5
            </p>
          </div>

          <div>
            <p className="text-slate-500 text-sm">
              Date
            </p>

            <p className="font-semibold">
              {new Date(
                review.created_at
              ).toLocaleDateString()}
            </p>
          </div>

          <div>
            <p className="text-slate-500 text-sm mb-2">
              Comment
            </p>

            <div className="bg-slate-50 rounded-xl p-4">
              {review.comment}
            </div>
          </div>

          {review.is_visible ? (
            <button
                onClick={() =>
                onHide(review.id)
                }
                className="bg-red-50 text-red-700 px-4 py-2 rounded-xl"
            >
                Hide Review
            </button>
            ) : (
            <button
                onClick={() =>
                onShow(review.id)
                }
                className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl"
            >
                Restore Review
            </button>
            )}

        </div>

        <div className="flex justify-end mt-8">
          <button
            onClick={onClose}
            className="border px-5 py-3 rounded-xl"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}