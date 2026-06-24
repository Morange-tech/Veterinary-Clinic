import {
  Search,
  Filter,
} from "lucide-react";
import { getProducts } from "../../../api/clinic/productApi";
export default function ProductFilters({
  search,
  setSearch,
  category,
  setCategory,
  stockFilter,
  setStockFilter,
}) {
  const matchesStock = !stockFilter || 
  (stockFilter === "available" && getProducts.stock > 10) || 
  (stockFilter === "low" && getProducts.stock > 0 && getProducts.stock <= 10) || 
  (stockFilter === "out" && getProducts.stock === 0)
  return (
    <div
      className="
      bg-white
      border
      rounded-3xl
      p-5
      shadow-sm
    "
    >
      <div
        className="
        grid
        md:grid-cols-3
        gap-4
      "
      >
        {/* SEARCH */}

        <div className="relative">
          <Search
            size={18}
            className="
            absolute
            left-3
            top-1/2
            -translate-y-1/2
            text-slate-400
          "
          />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="
            w-full
            border
            rounded-xl
            py-3
            pl-10
            pr-4
            focus:outline-none
            focus:ring-2
            focus:ring-emerald-500
          "
          />
        </div>

        {/* CATEGORY */}

        <select
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
          className="
          border
          rounded-xl
          p-3
          focus:outline-none
          focus:ring-2
          focus:ring-emerald-500
        "
        >
          <option value="">
            All Categories
          </option>

          <option value="Nutrition">
            Food
          </option>

          <option value="Medication">
            Medicine
          </option>

          <option value="Accessories">
            Accessories
          </option>

          <option value="Vaccines">
            Vaccines
          </option>
        </select>

        {/* STOCK */}

        <select
          value={stockFilter}
          onChange={(e) =>
            setStockFilter(
              e.target.value
            )
          }
          className="
          border
          rounded-xl
          p-3
          focus:outline-none
          focus:ring-2
          focus:ring-emerald-500
        "
        >
          <option value="">
            All Stock
          </option>

          <option value="available">
            In Stock
          </option>

          <option value="low">
            Low Stock
          </option>

          <option value="out">
            Out Of Stock
          </option>
        </select>
      </div>
    </div>
  );
}