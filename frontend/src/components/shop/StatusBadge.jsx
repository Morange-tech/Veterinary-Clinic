const STYLES = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  processing: "bg-blue-100 text-blue-800 border-blue-200",
  confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  shipped: "bg-indigo-100 text-indigo-800 border-indigo-200",
  out_for_delivery: "bg-indigo-100 text-indigo-800 border-indigo-200",
  delivered: "bg-emerald-100 text-emerald-800 border-emerald-200",
  completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
  canceled: "bg-red-100 text-red-700 border-red-200",
  failed: "bg-red-100 text-red-700 border-red-200",
};

const LABELS = {
  out_for_delivery: "Out for delivery",
};

export default function StatusBadge({ status = "pending", size = "md" }) {
  const key = String(status).toLowerCase().replace(/\s+/g, "_");
  const cls =
    STYLES[key] || "bg-slate-100 text-slate-700 border-slate-200";

  const sizeCls =
    size === "sm"
      ? "px-2.5 py-1 text-xs"
      : size === "lg"
      ? "px-5 py-2.5 text-sm"
      : "px-4 py-2 text-sm";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border font-semibold capitalize ${cls} ${sizeCls}`}
    >
      <span className="h-2 w-2 rounded-full bg-current opacity-70" />
      {LABELS[key] || status}
    </span>
  );
}