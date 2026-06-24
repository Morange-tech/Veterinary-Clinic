export default function AppointmentStatusBadge({
  status,
}) {
  const styles = {
    PENDING:
      "bg-yellow-100 text-yellow-700",

    APPROVED:
      "bg-blue-100 text-blue-700",

    COMPLETED:
      "bg-emerald-100 text-emerald-700",

    CANCELLED:
      "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        styles[status] ||
        "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}