import { Search } from "lucide-react";

export default function ProductFilters({
  search,
  setSearch,
  category,
  setCategory,
  stockFilter,
  setStockFilter,
}) {
  const selectClass =
    "bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200";

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            strokeWidth={2}
          />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={selectClass}
        >
          <option value="">All Categories</option>
          <option value="Nutrition">Food</option>
          <option value="Medication">Medicine</option>
          <option value="Accessories">Accessories</option>
          <option value="Vaccines">Vaccines</option>
        </select>

        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          className={selectClass}
        >
          <option value="">All Stock</option>
          <option value="available">In Stock</option>
          <option value="low">Low Stock</option>
          <option value="out">Out Of Stock</option>
        </select>
      </div>
    </div>
  );
}