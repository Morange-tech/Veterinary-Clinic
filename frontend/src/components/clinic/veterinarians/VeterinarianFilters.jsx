export default function VeterinarianFilters({
  search,
  setSearch,
}) {
  return (
    <div
      className="
      bg-gray-50
      rounded-3xl
      border
      p-5
    "
    >
      <input
        type="text"
        placeholder="Search veterinarian..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="
          w-full
          border
          rounded-xl
          px-4
          py-3
          outline-none
        "
      />
    </div>
  );
}