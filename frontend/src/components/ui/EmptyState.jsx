import { Link } from "react-router-dom";
import { Search, ShoppingBag, Calendar, Heart, Inbox, ClipboardList, Package } from "lucide-react";

const ILLUSTRATIONS = {
  search: Search,
  cart: ShoppingBag,
  appointment: Calendar,
  pet: Heart,
  notification: Inbox,
  list: ClipboardList,
  order: Package,
};

export default function EmptyState({
  type = "list",
  title,
  description,
  primaryAction,
  secondaryAction,
  compact = false,
}) {
  const Icon = ILLUSTRATIONS[type] || ClipboardList;
  const wrapperClasses = compact
    ? "py-12 px-6"
    : "py-20 px-6";

  return (
    <div className={`bg-white rounded-3xl border border-slate-200 shadow-sm ${wrapperClasses} text-center`}>
      <div className="mx-auto w-20 h-20 rounded-2xl bg-slate-50 flex items-center justify-center mb-5">
        <Icon size={40} strokeWidth={1.5} className="text-slate-400" />
      </div>
      <h3 className={`font-bold text-slate-900 ${compact ? "text-xl" : "text-2xl"}`}>
        {title}
      </h3>
      {description && (
        <p className="text-slate-500 mt-3 max-w-md mx-auto leading-relaxed text-sm">
          {description}
        </p>
      )}
      <div className={`flex items-center justify-center gap-3 ${compact ? "mt-5" : "mt-8"} flex-wrap`}>
        {primaryAction && (
          primaryAction.to ? (
            <Link
              to={primaryAction.to}
              className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors"
            >
              {primaryAction.label}
            </Link>
          ) : (
            <button
              onClick={primaryAction.onClick}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors"
            >
              {primaryAction.label}
            </button>
          )
        )}
        {secondaryAction && (
          secondaryAction.to ? (
            <Link
              to={secondaryAction.to}
              className="inline-block border border-slate-200 hover:bg-slate-50 text-slate-700 px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors"
            >
              {secondaryAction.label}
            </Link>
          ) : (
            <button
              onClick={secondaryAction.onClick}
              className="border border-slate-200 hover:bg-slate-50 text-slate-700 px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors"
            >
              {secondaryAction.label}
            </button>
          )
        )}
      </div>
    </div>
  );
}
