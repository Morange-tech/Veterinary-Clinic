export default function AppointmentFilters({
  search,
  setSearch,
  status,
  setStatus,
}) {
  return (
    <div
      className="
        bg-white
        rounded-2xl
        p-5
        border
        border-gray-100
        flex
        flex-col
        md:flex-row
        gap-4
      "
    >
      <input
        type="text"
        placeholder="Search pet or owner..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="
          flex-1
          border
          rounded-xl
          px-4
          py-3
          outline-none
        "
      />

      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value)
        }
        className="
          border
          rounded-xl
          px-4
          py-3
          outline-none
        "
      >
        <option value="">
          All Statuses
        </option>

        <option value="PENDING">
          Pending
        </option>

        <option value="APPROVED">
          Approved
        </option>

        <option value="COMPLETED">
          Completed
        </option>

        <option value="CANCELLED">
          Cancelled
        </option>
      </select>
    </div>
  );
}