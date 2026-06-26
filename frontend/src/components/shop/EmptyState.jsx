export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm py-20 px-8 text-center">
      {Icon && <Icon size={72} className="mx-auto text-slate-300 mb-5" />}
      <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
      {description && (
        <p className="text-slate-500 mt-3 max-w-md mx-auto leading-6">
          {description}
        </p>
      )}
      {actionLabel && (
        <button
          onClick={onAction}
          className="mt-8 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-semibold transition"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}