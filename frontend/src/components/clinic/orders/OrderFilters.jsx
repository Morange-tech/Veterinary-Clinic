export default function OrderFilters({
  search,
  setSearch,
  status,
  setStatus,
}) {
  return (
    <div
      className="
        bg-white
        rounded-3xl
        border
        p-5
      "
    >
      <div className="grid md:grid-cols-2 gap-4">

        <input
          type="text"
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          placeholder="Search order code..."
          className="
            border
            rounded-xl
            p-3
          "
        />

        <select
          value={status}
          onChange={(e) =>
            setStatus(
              e.target.value
            )
          }
          className="
            border
            rounded-xl
            p-3
          "
        >
          <option value="">
            All Statuses
          </option>

          <option value="PENDING">
            Pending
          </option>

          <option value="COMPLETED">
            Completed
          </option>

          <option value="CANCELLED">
            Cancelled
          </option>
        </select>

      </div>
    </div>
  );
}