import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import ProductCard from "../../../components/shop/ProductCard";
import { getProducts, getCategories } from "../../../api/shopApi";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const [
        productsData,
        categoriesData,
      ] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);

      setProducts(productsData);

      setCategories(categoriesData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts =
    products.filter((product) => {
      const matchesSearch =
        product.name
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        selectedCategory === "all" ||
        product.categoryId ===
          selectedCategory ||
        product.category?.id ===
          selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* HEADER */}

        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            Pet Shop
          </h1>

          <p className="text-slate-500 mt-2">
            Food, medication,
            supplements and pet
            accessories.
          </p>
        </div>

        {/* SEARCH */}

        <div className="relative mb-8">
          <Search
            size={20}
            className="
              absolute
              left-4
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
              bg-white
              border
              rounded-2xl
              pl-12
              pr-4
              py-4
              focus:outline-none
              focus:ring-2
              focus:ring-emerald-500
            "
          />
        </div>

        {/* CATEGORIES */}

        <div className="flex flex-wrap gap-3 mb-10">

          <button
            onClick={() =>
              setSelectedCategory(
                "all"
              )
            }
            className={`
              px-5 py-2 rounded-xl
              transition
              ${
                selectedCategory ===
                "all"
                  ? "bg-emerald-600 text-white"
                  : "bg-white border"
              }
            `}
          >
            All
          </button>

          {categories.map(
            (category) => (
              <button
                key={category.id}
                onClick={() =>
                  setSelectedCategory(
                    category.id
                  )
                }
                className={`
                  px-5 py-2 rounded-xl
                  transition
                  ${
                    selectedCategory ===
                    category.id
                      ? "bg-emerald-600 text-white"
                      : "bg-white border"
                  }
                `}
              >
                {category.name}
              </button>
            )
          )}

        </div>

        {/* PRODUCTS */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {filteredProducts.length ===
          0 ? (
            <div className="col-span-full text-center py-20">

              <h3 className="text-2xl font-bold">
                No Products Found
              </h3>

              <p className="text-slate-500 mt-2">
                Try changing your
                search or category.
              </p>

            </div>
          ) : (
            filteredProducts.map(
              (product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              )
            )
          )}

        </div>

      </div>
    </div>
  );
}