export default function OrderStatusBadge({
  status,
}) {
  const colors = {
    PENDING:
      "bg-yellow-100 text-yellow-700",

    COMPLETED:
      "bg-emerald-100 text-emerald-700",

    CANCELLED:
      "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`
        px-3
        py-1
        rounded-full
        text-xs
        font-medium
        ${colors[status]}
      `}
    >
      {status}
    </span>
  );
}