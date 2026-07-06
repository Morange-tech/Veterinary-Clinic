export default function AppointmentStatusBadge({
  status,
}) {
  const key = String(status || "").toUpperCase();

  const styles = {
    PENDING: "bg-amber-50 text-amber-700",
    APPROVED: "bg-emerald-50 text-emerald-700",
    COMPLETED: "bg-blue-50 text-blue-700",
    CANCELLED: "bg-red-50 text-red-700",
  };

  const labels = {
    PENDING: "Pending",
    APPROVED: "Approved",
    COMPLETED: "Completed",
    CANCELLED: "Cancelled",
  };

  return (
    <span
      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
        styles[key] || "bg-slate-100 text-slate-700"
      }`}
    >
      {labels[key] || status}
    </span>
  );
}