import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Package,
  SlidersHorizontal,
  X,
} from "lucide-react";

import ProductCard from "../../../components/shop/ProductCard";
import ProductCardSkeleton from "../../../components/shop/ProductCardSkeleton";
import EmptyState from "../../../components/ui/EmptyState";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import Pagination from "../../../components/ui/Pagination";
import PageMeta from "../../../components/seo/PageMeta";

import { getProducts, getCategories } from "../../../api/shopApi";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low → High" },
  { value: "price_desc", label: "Price: High → Low" },
  { value: "name_asc", label: "Alphabetical (A-Z)" },
];

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  useEffect(() => {
    setPage(1);
  }, [search, selectedCategory, sort]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);
        if (cancelled) return;
        setProducts(productsData || []);
        setCategories(categoriesData || []);
      } catch (err) {
        console.error("Shop load failed", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesSearch =
        !term ||
        product.name?.toLowerCase().includes(term) ||
        product.description?.toLowerCase().includes(term);
      const matchesCategory =
        selectedCategory === "all" ||
        Number(product.category_id) === Number(selectedCategory);
      return matchesSearch && matchesCategory;
    });

    const sorted = [...filtered];
    switch (sort) {
      case "price_asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name_asc":
        sorted.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        break;
      default:
        sorted.sort(
          (a, b) =>
            new Date(b.created_at || 0).getTime() -
            new Date(a.created_at || 0).getTime()
        );
    }
    return sorted;
  }, [products, search, selectedCategory, sort]);

  const totalPages = Math.ceil(filteredProducts.length / pageSize) || 1;
  const paginatedProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setSort("newest");
  };

  const hasFilters =
    search !== "" || selectedCategory !== "all" || sort !== "newest";

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <PageMeta title="Pet Shop" description="Premium pet food, medicines, supplements and accessories." />
      <section className="bg-linear-to-r from-emerald-700 via-emerald-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="max-w-3xl">
            <Breadcrumbs items={[{ label: "Shop" }]} />
            <span className="inline-flex items-center gap-2 bg-white/15 text-white px-4 py-2 rounded-full backdrop-blur text-sm font-semibold">
              <Package size={16} />
              Premium Pet Products
            </span>
            <h1 className="text-5xl font-bold text-white mt-6">Pet Shop</h1>
            <p className="text-emerald-50 text-lg mt-5 leading-8">
              Discover premium pet food, medicines, supplements and accessories
              carefully selected for your pets.
            </p>
            <div className="flex gap-10 mt-10">
              <div>
                <h2 className="text-3xl font-bold text-white">
                  {products.length}
                </h2>
                <p className="text-emerald-100">Products</p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white">
                  {categories.length}
                </h2>
                <p className="text-emerald-100">Categories</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-[1fr_auto] gap-4 mb-6">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products by name or description..."
              className="w-full rounded-2xl border border-slate-200 bg-white pl-14 pr-12 py-4 shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none transition"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="relative">
            <SlidersHorizontal
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none rounded-2xl border border-slate-200 bg-white pl-11 pr-10 py-4 shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none transition font-medium text-slate-700 min-w-55"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  Sort: {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-10">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-5 py-2 rounded-xl transition font-medium ${
              selectedCategory === "all"
                ? "bg-emerald-600 text-white shadow-lg"
                : "bg-white border border-slate-200 hover:border-emerald-500 text-slate-700"
            }`}
          >
            All Products
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(String(category.id))}
              className={`px-5 py-2 rounded-xl transition font-medium ${
                Number(selectedCategory) === Number(category.id)
                  ? "bg-emerald-600 text-white shadow-lg"
                  : "bg-white border border-slate-200 hover:border-emerald-500 text-slate-700"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        )}

        {!loading && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Products</h2>
              <span className="text-slate-500 text-sm">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "item" : "items"} found
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <EmptyState
                type="search"
                title="No products found"
                description="Try a different keyword, category, or reset your filters."
                primaryAction={
                  hasFilters
                    ? { label: "Reset filters", onClick: resetFilters }
                    : undefined
                }
              />
            ) : (
              <>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={setPage}
                />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}