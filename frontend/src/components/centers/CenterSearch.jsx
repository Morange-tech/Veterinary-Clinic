import { Search } from "lucide-react";

const CenterSearch = ({
  search,
  setSearch,
  handleSearch,
}) => {
  return (
    <form
      onSubmit={handleSearch}
      className="mb-10"
    >
      <div className="flex">
        <input
          type="text"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search by name or location"
          className="flex-1 border border-gray-300 px-5 py-3 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 px-6 text-white rounded-r-lg flex items-center gap-2"
        >
          <Search size={18} />
          Search
        </button>
      </div>
    </form>
  );
};

export default CenterSearch;