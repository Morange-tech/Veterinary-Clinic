import { X, User, Star, Calendar, Eye, EyeOff } from "lucide-react";

export default function ReviewDetailsModal({
  isOpen,
  review,
  onClose,
  onHide,
  onShow,
}) {
  if (!isOpen || !review) return null;

  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            strokeWidth={2}
            className={i < rating ? "fill-amber-400 text-amber-400" : "text-slate-300"}
          />
        ))}
      </div>
    );
  };

  const detailRows = [
    { icon: User, label: "Customer", value: review.customer_name },
    { icon: Calendar, label: "Date", value: review.created_at ? new Date(review.created_at).toLocaleDateString() : "—" },
  ];

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl p-6 w-full max-w-xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Review Details</h2>
            <p className="text-sm text-slate-500 mt-1">Customer feedback</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          {detailRows.map((row) => {
            const Icon = row.icon;
            return (
              <div key={row.label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
                  <Icon size={18} strokeWidth={2} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{row.label}</p>
                  <p className="text-sm font-semibold text-slate-900">{row.value}</p>
                </div>
              </div>
            );
          })}

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500">
              <Star size={18} strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Rating</p>
              <div className="flex items-center gap-2">
                {renderStars(review.rating)}
                <span className="text-sm font-semibold text-slate-900">{review.rating}/5</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-2">Comment</p>
            <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-700 leading-relaxed border border-slate-100">
              {review.comment}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Visibility:</span>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                review.is_visible ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
              }`}
            >
              {review.is_visible ? "Visible" : "Hidden"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-6 border-t border-slate-100">
          {review.is_visible ? (
            <button
              onClick={() => onHide(review.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <EyeOff size={16} strokeWidth={2} />
              Hide Review
            </button>
          ) : (
            <button
              onClick={() => onShow(review.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 text-sm font-medium shadow-sm shadow-emerald-200 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              <Eye size={16} strokeWidth={2} />
              Restore Review
            </button>
          )}

          <button
            onClick={onClose}
            className="ml-auto px-5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}