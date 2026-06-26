import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Package,
  SlidersHorizontal,
  X,
  ShoppingBag,
} from "lucide-react";

import ProductCard from "../../../components/shop/ProductCard";
import ProductCardSkeleton from "../../../components/shop/ProductCardSkeleton";
import EmptyState from "../../../components/shop/EmptyState";

import { getProducts, getCategories } from "../../../api/shopApi";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low → High" },
  { value: "price_desc", label: "Price: High → Low" },
  { value: "name_asc", label: "Alphabetical (A–Z)" },
];

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sort, setSort] = useState("newest");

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

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setSort("newest");
  };

  const hasFilters =
    search !== "" || selectedCategory !== "all" || sort !== "newest";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <section className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="max-w-3xl">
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
              className="appearance-none rounded-2xl border border-slate-200 bg-white pl-11 pr-10 py-4 shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none transition font-medium text-slate-700 min-w-[220px]"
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
                icon={ShoppingBag}
                title="No products found"
                description="Try a different keyword, category, or reset your filters."
                actionLabel={hasFilters ? "Reset filters" : undefined}
                onAction={hasFilters ? resetFilters : undefined}
              />
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  ShoppingCart,
  Minus,
  Plus,
  Package,
  ShieldCheck,
  Truck,
  ArrowLeft,
  Zap,
  CheckCircle2,
} from "lucide-react";

import { getProduct } from "../../../api/shopApi";
import { useCart } from "../../../context/CartContext";
import { useToast } from "../../../context/ToastContext";

const PLACEHOLDER = "https://placehold.co/700x700?text=Pet+Product";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Cart context gives us optimistic add with rollback + badge updates.
  const { addItem } = useCart();
  const toast = useToast();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false); // small inline confirmation

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const data = await getProduct(id);
        if (!cancelled) {
          setProduct(data);
          // Reset quantity on product change.
          setQuantity(1);
        }
      } catch (err) {
        console.error("Product load failed", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const outOfStock = !product || Number(product.stock) <= 0;
  const maxQty = product ? Number(product.stock) : 1;

  const handleAddToCart = async () => {
    if (!product || outOfStock) return;
    try {
      setAdding(true);
      await addItem(product, quantity);

      // Inline confirmation (badge updates automatically via CartContext).
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1800);

      toast.success(`Added ${quantity} × ${product.name} to cart`);
    } catch (err) {
      // CartContext already rolled back; surface the failure.
      toast.error("Could not add to cart. Please try again.");
    } finally {
      setAdding(false);
    }
  };

  const handleBuyNow = async () => {
    if (!product || outOfStock) return;
    try {
      setAdding(true);
      await addItem(product, quantity);
      navigate("/checkout");
    } catch {
      toast.error("Could not start checkout. Please try again.");
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-14 animate-pulse">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="h-[550px] rounded-3xl bg-slate-200" />
          <div className="space-y-5">
            <div className="h-12 bg-slate-200 rounded-xl w-1/3" />
            <div className="h-10 bg-slate-200 rounded-xl w-3/4" />
            <div className="h-8 bg-slate-200 rounded-xl w-1/2" />
            <div className="h-40 bg-slate-200 rounded-xl" />
            <div className="h-14 bg-slate-200 rounded-xl" />
            <div className="h-14 bg-slate-200 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-24 px-6">
        <Package size={80} className="mx-auto text-slate-300" />
        <h2 className="text-3xl font-bold mt-6 text-slate-900">
          Product not found
        </h2>
        <p className="text-slate-500 mt-2">
          This product doesn't exist or has been removed.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 mt-8 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold transition"
        >
          <ArrowLeft size={18} />
          Back to shop
        </Link>
      </div>
    );
  }

  const imageUrl = buildImageUrl(product.image);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* BACK LINK */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-emerald-700 font-medium"
        >
          <ArrowLeft size={18} />
          Continue shopping
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid lg:grid-cols-2 gap-14">
          {/* IMAGE */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
            <div className="aspect-square rounded-3xl overflow-hidden bg-slate-50">
              <img
                src={imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = PLACEHOLDER;
                }}
              />
            </div>
          </div>

          {/* INFO */}
          <div>
            <span className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold">
              {product.category?.name || categoryLabel(product, [])}
            </span>

            <h1 className="text-4xl lg:text-5xl font-black mt-5 leading-tight text-slate-900">
              {product.name}
            </h1>

            <div className="flex items-center gap-5 mt-7 flex-wrap">
              <h2 className="text-4xl font-black text-emerald-600">
                FCFA {Number(product.price).toLocaleString()}
              </h2>

              <span
                className={`px-4 py-2 rounded-full font-semibold text-sm ${
                  outOfStock
                    ? "bg-red-100 text-red-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {outOfStock
                  ? "Out of stock"
                  : `${product.stock} in stock`}
              </span>

              {product.rating != null && (
                <span className="px-4 py-2 rounded-full bg-amber-50 text-amber-700 font-semibold text-sm">
                  ★ {Number(product.rating).toFixed(1)}
                </span>
              )}
            </div>

            <p className="text-slate-600 leading-8 mt-8">
              {product.description}
            </p>

            {/* FEATURES */}
            <div className="grid grid-cols-2 gap-4 mt-10">
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <ShieldCheck
                  className="text-emerald-600"
                  size={28}
                />
                <h3 className="font-bold mt-3 text-slate-900">
                  Quality assured
                </h3>
                <p className="text-slate-500 text-sm mt-2">
                  Vet approved products.
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <Truck className="text-emerald-600" size={28} />
                <h3 className="font-bold mt-3 text-slate-900">
                  Fast delivery
                </h3>
                <p className="text-slate-500 text-sm mt-2">
                  Safe delivery to your doorstep.
                </p>
              </div>
            </div>

            {/* INGREDIENTS / USAGE — shown only when backend supplies them */}
            {(product.ingredients || product.usage || product.weight || product.brand) && (
              <div className="mt-10 grid sm:grid-cols-2 gap-4">
                {product.ingredients && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <h3 className="font-bold text-slate-900">Ingredients</h3>
                    <p className="text-slate-600 mt-2 text-sm leading-6 whitespace-pre-line">
                      {product.ingredients}
                    </p>
                  </div>
                )}
                {product.usage && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <h3 className="font-bold text-slate-900">Usage</h3>
                    <p className="text-slate-600 mt-2 text-sm leading-6 whitespace-pre-line">
                      {product.usage}
                    </p>
                  </div>
                )}
                {(product.weight || product.brand) && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:col-span-2">
                    <h3 className="font-bold text-slate-900">
                      Specifications
                    </h3>
                    <ul className="mt-2 text-sm text-slate-600 space-y-1">
                      {product.brand && (
                        <li>
                          <span className="font-semibold">Brand:</span>{" "}
                          {product.brand}
                        </li>
                      )}
                      {product.weight && (
                        <li>
                          <span className="font-semibold">Weight:</span>{" "}
                          {product.weight}
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* QUANTITY */}
            {!outOfStock && (
              <div className="mt-10">
                <h3 className="font-bold mb-4 text-slate-900">Quantity</h3>
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-3 bg-white rounded-2xl border border-slate-200 p-1">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 transition flex items-center justify-center"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="w-10 text-center text-xl font-bold text-slate-900">
                      {quantity}
                    </span>
                    <button
                      onClick={() =>
                        setQuantity((q) => Math.min(maxQty, q + 1))
                      }
                      disabled={quantity >= maxQty}
                      className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 transition flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                      aria-label="Increase quantity"
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  <span className="text-sm text-slate-500">
                    Subtotal:{" "}
                    <span className="font-bold text-emerald-600">
                      FCFA{" "}
                      {(Number(product.price) * quantity).toLocaleString()}
                    </span>
                  </span>
                </div>
              </div>
            )}

            {/* ACTIONS */}
            <div className="grid sm:grid-cols-2 gap-3 mt-10">
              <button
                disabled={adding || outOfStock}
                onClick={handleAddToCart}
                className={`relative border-2 rounded-2xl py-5 text-lg font-bold flex justify-center items-center gap-3 transition ${
                  justAdded
                    ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                    : "border-emerald-600 bg-white text-emerald-700 hover:bg-emerald-50"
                } disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {justAdded ? (
                  <>
                    <CheckCircle2 size={22} />
                    Added to cart
                  </>
                ) : (
                  <>
                    <ShoppingCart size={22} />
                    {adding ? "Adding..." : "Add to cart"}
                  </>
                )}
              </button>

              <button
                disabled={adding || outOfStock}
                onClick={handleBuyNow}
                className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white rounded-2xl py-5 text-lg font-bold flex justify-center items-center gap-3 transition"
              >
                <Zap size={22} />
                {adding ? "Please wait..." : "Buy now"}
              </button>
            </div>

            <p className="text-xs text-slate-400 mt-4 text-center sm:text-left">
              Adding to cart updates the cart badge instantly. Use{" "}
              <strong>Buy now</strong> to skip ahead to checkout.
            </p>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-10 mt-14">
          <h2 className="text-3xl font-bold mb-6 text-slate-900">
            Product description
          </h2>
          <p className="leading-8 text-slate-600 whitespace-pre-line">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// Helpers
// ----------------------------------------------------------------------------

function buildImageUrl(image) {
  if (!image) return PLACEHOLDER;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  const base =
    import.meta.env.VITE_STORAGE_URL || "http://127.0.0.1:8000/storage/";
  return `${base}${image}`;
}

function categoryLabel(product, categories) {
  const found = categories.find((c) => c.id === product.category_id);
  return found?.name || "General";
}

import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Package,
  Truck,
  Home,
  ArrowRight,
  Loader2,
} from "lucide-react";

import { getOrder } from "../../../api/orderApi";

export default function OrderSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const orderId = params.get("id");

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(orderId));

  useEffect(() => {
    if (!orderId) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const data = await getOrder(orderId);
        if (!cancelled) setOrder(data);
      } catch (err) {
        console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  const estimatedDelivery = (() => {
    if (order?.estimated_delivery) return order.estimated_delivery;
    const created = order?.created_at ? new Date(order.created_at) : new Date();
    const start = new Date(created);
    start.setDate(start.getDate() + 2);
    const end = new Date(created);
    end.setDate(end.getDate() + 4);
    const fmt = (d) =>
      d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    return `${fmt(start)} – ${fmt(end)}`;
  })();

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-10 text-center">
          {loading ? (
            <Loader2 size={56} className="mx-auto text-emerald-600 animate-spin" />
          ) : (
            <div className="mx-auto w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle2 size={48} className="text-emerald-600" />
            </div>
          )}
          <h1 className="text-4xl font-black mt-6 text-slate-900">
            Order placed
          </h1>
          {orderId ? (
            <p className="text-slate-600 mt-3">
              Thanks! Your order{" "}
              <span className="font-bold text-slate-900">#{orderId}</span> has
              been received.
            </p>
          ) : (
            <p className="text-slate-600 mt-3">
              Thanks! Your order has been received.
            </p>
          )}

          <div className="grid sm:grid-cols-2 gap-4 mt-10">
            <div className="bg-slate-50 rounded-2xl p-5 text-left">
              <Package className="text-emerald-600 mb-2" size={22} />
              <p className="text-xs text-slate-500 font-semibold uppercase">
                Order number
              </p>
              <p className="text-xl font-black text-slate-900 mt-1">
                #{orderId || "—"}
              </p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-5 text-left">
              <Truck className="text-emerald-600 mb-2" size={22} />
              <p className="text-xs text-slate-500 font-semibold uppercase">
                Estimated delivery
              </p>
              <p className="text-xl font-black text-slate-900 mt-1">
                {loading ? "…" : estimatedDelivery}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 mt-10">
            <Link
              to="/shop"
              className="flex items-center justify-center gap-2 bg-white border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 py-4 rounded-2xl font-bold transition"
            >
              <Home size={18} />
              Continue shopping
            </Link>
            <button
              onClick={() =>
                orderId ? navigate(`/orders/${orderId}`) : navigate("/orders")
              }
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold transition"
            >
              View order
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Calendar, ShoppingBag, Package } from "lucide-react";

import EmptyState from "../../../components/shop/EmptyState";
import StatusBadge from "../../../components/shop/StatusBadge";
import { getOrders } from "../../../api/orderApi";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getOrders();
        if (!cancelled) setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load orders", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="space-y-5 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-36 bg-slate-200 rounded-3xl" />
          ))}
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen flex justify-center items-center px-6">
        <EmptyState
          icon={ShoppingBag}
          title="No orders yet"
          description="Your orders will appear here after checkout."
          actionLabel="Visit shop"
          onAction={() => navigate("/shop")}
        />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl lg:text-5xl font-black mb-8 text-slate-900">
          My orders
        </h1>
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </div>
      </div>
    </div>
  );
}

function OrderRow({ order }) {
  const itemsCount = order.items_count ?? order.items?.length ?? 0;
  const date = order.created_at ? new Date(order.created_at) : null;
  const dateLabel = date
    ? date.toLocaleDateString(undefined, {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "—";

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg transition p-6 sm:p-8">
      <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-center">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
            <Package className="text-emerald-600" size={22} />
          </div>
          <div className="min-w-0">
            <h2 className="text-2xl font-black text-slate-900">#{order.id}</h2>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <Calendar size={15} />
                {dateLabel}
              </span>
              <span>
                {itemsCount} {itemsCount === 1 ? "item" : "items"}
              </span>
              <StatusBadge status={order.status} size="sm" />
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 font-semibold uppercase">Total</p>
          <p className="text-2xl font-black text-emerald-600">
            FCFA {Number(order.total).toLocaleString()}
          </p>
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <Link
          to={`/orders/${order.id}`}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-semibold transition"
        >
          <Eye size={18} />
          View details
        </Link>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Package,
  Calendar,
  User,
  Phone,
  MapPin,
  CreditCard,
  CheckCircle,
  Truck,
  NotebookPen,
  ArrowLeft,
  Clock,
} from "lucide-react";

import StatusBadge from "../../../components/shop/StatusBadge";
import { getOrder } from "../../../api/orderApi";

const PLACEHOLDER = "https://placehold.co/120x120?text=Pet";
const STORAGE_URL = (
  import.meta.env.VITE_STORAGE_URL || "http://127.0.0.1:8000/storage/"
).replace(/\/+$/, "");

const buildImageUrl = (image) => {
  if (!image) return null;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `${STORAGE_URL}/${image}`;
};

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getOrder(id);
        if (!cancelled) setOrder(data);
      } catch (err) {
        console.error("Failed to load order", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12 animate-pulse">
        <div className="h-[500px] rounded-3xl bg-slate-200" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-20 px-6">
        <Package size={80} className="mx-auto text-slate-300" />
        <h2 className="text-3xl font-bold mt-6 text-slate-900">
          Order not found
        </h2>
        <Link
          to="/orders"
          className="inline-flex items-center gap-2 mt-8 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold transition"
        >
          <ArrowLeft size={18} />
          Back to orders
        </Link>
      </div>
    );
  }

  const dateLabel = order.created_at
    ? new Date(order.created_at).toLocaleDateString(undefined, {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "—";

  const computedSubtotal =
    order.items?.reduce(
      (sum, item) =>
        sum +
        Number(item.unit_price || item.price || 0) * Number(item.quantity || 0),
      0
    ) ?? 0;

  const subtotal = order.subtotal != null ? Number(order.subtotal) : computedSubtotal;
  const deliveryFee = Number(order.delivery_fee ?? 0);
  const total = order.total != null ? Number(order.total) : subtotal + deliveryFee;

  const hasCustomer = !!order.customer;
  const hasContact = !!(order.phone || order.address);
  const hasNotes = !!order.notes;
  const hasTimeline = Array.isArray(order.timeline) && order.timeline.length > 0;

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <Link
          to="/orders"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-emerald-700 font-medium mb-6"
        >
          <ArrowLeft size={18} />
          Back to orders
        </Link>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <div className="flex justify-between items-center flex-wrap gap-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center">
                <Package className="text-emerald-600" size={26} />
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-black text-slate-900">
                  Order #{order.id}
                </h1>
                <div className="flex items-center gap-2 mt-3 text-slate-500">
                  <Calendar size={16} />
                  {dateLabel}
                </div>
              </div>
            </div>
            <StatusBadge status={order.status} size="lg" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {(hasCustomer || hasContact) && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
              <h2 className="font-bold text-2xl mb-6 text-slate-900">
                Customer information
              </h2>
              <div className="space-y-5">
                {hasCustomer && (
                  <InfoRow
                    icon={User}
                    label="Customer"
                    value={
                      typeof order.customer === "string"
                        ? order.customer
                        : order.customer?.name || "—"
                    }
                  />
                )}
                {order.phone && (
                  <InfoRow icon={Phone} label="Phone" value={order.phone} />
                )}
                {order.address && (
                  <InfoRow icon={MapPin} label="Address" value={order.address} />
                )}
                {order.payment_method && (
                  <InfoRow
                    icon={CreditCard}
                    label="Payment method"
                    value={order.payment_method}
                  />
                )}
              </div>
            </div>
          )}

          <div
            className={`bg-white rounded-3xl border border-slate-200 shadow-sm p-8 ${
              !(hasCustomer || hasContact) ? "md:col-span-2" : ""
            }`}
          >
            <h2 className="font-bold text-2xl mb-6 text-slate-900">
              Payment summary
            </h2>
            <div className="space-y-4">
              <Row label="Subtotal" value={`FCFA ${subtotal.toLocaleString()}`} />
              <Row
                label="Delivery"
                value={
                  deliveryFee > 0
                    ? `FCFA ${deliveryFee.toLocaleString()}`
                    : "Calculated at delivery"
                }
                muted={deliveryFee === 0}
              />
              <hr className="border-slate-200" />
              <Row
                label="Total"
                value={`FCFA ${total.toLocaleString()}`}
                highlight
              />
              <div className="flex items-center gap-3 mt-6 p-4 rounded-2xl bg-emerald-50 text-emerald-800 text-sm">
                <CheckCircle size={20} className="text-emerald-600" />
                <span>
                  Payment will be handled according to clinic policy on
                  delivery.
                </span>
              </div>
            </div>
          </div>
        </div>

        {hasNotes && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 mt-6">
            <div className="flex items-center gap-3 mb-3">
              <NotebookPen className="text-emerald-600" size={22} />
              <h2 className="font-bold text-2xl text-slate-900">
                Delivery notes
              </h2>
            </div>
            <p className="text-slate-700 leading-7 whitespace-pre-line">
              {order.notes}
            </p>
          </div>
        )}

        {hasTimeline && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 mt-6">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="text-emerald-600" size={22} />
              <h2 className="font-bold text-2xl text-slate-900">Timeline</h2>
            </div>
            <ol className="relative border-l-2 border-emerald-200 ml-3 space-y-6">
              {order.timeline.map((evt, idx) => (
                <li key={idx} className="pl-6">
                  <span className="absolute -left-[9px] w-4 h-4 rounded-full bg-emerald-600 ring-4 ring-emerald-100" />
                  <p className="font-semibold text-slate-900 capitalize">
                    {evt.status || evt.label || "Update"}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {evt.at ? new Date(evt.at).toLocaleString() : "—"}
                  </p>
                  {evt.note && (
                    <p className="text-sm text-slate-600 mt-1">{evt.note}</p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 mt-6">
          <div className="flex items-center gap-3 mb-6">
            <Truck className="text-emerald-600" size={22} />
            <h2 className="text-2xl font-bold text-slate-900">
              Ordered products
            </h2>
          </div>
          <div className="space-y-5">
            {order.items?.length > 0 ? (
              order.items.map((item, idx) => {
                const imageUrl = buildImageUrl(item.image) || PLACEHOLDER;
                const lineTotal =
                  item.line_total != null
                    ? Number(item.line_total)
                    : Number(item.unit_price || item.price || 0) *
                      Number(item.quantity || 0);
                return (
                  <div
                    key={item.id ?? `item-${item.product_id}-${idx}`}
                    className="flex items-center gap-4 border-b border-slate-100 last:border-b-0 pb-5 last:pb-0"
                  >
                    <img
                      src={imageUrl}
                      alt={item.name || `Product #${item.product_id}`}
                      className="w-20 h-20 rounded-2xl object-cover bg-slate-100 flex-shrink-0"
                      onError={(e) => {
                        e.currentTarget.src = PLACEHOLDER;
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg text-slate-900">
                        {item.name || `Product #${item.product_id}`}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        Quantity: {item.quantity} · Unit price: FCFA{" "}
                        {Number(item.unit_price || item.price || 0).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-600">
                        FCFA {lineTotal.toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-slate-500 text-sm">No items in this order.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-4">
      <Icon className="text-emerald-600 flex-shrink-0 mt-0.5" size={22} />
      <div className="min-w-0">
        <p className="text-xs text-slate-500 font-semibold uppercase">{label}</p>
        <h3 className="font-semibold text-slate-900 mt-0.5 break-words">
          {value}
        </h3>
      </div>
    </div>
  );
}

function Row({ label, value, highlight, muted }) {
  if (highlight) {
    return (
      <div className="flex justify-between items-end text-2xl font-black">
        <span className="text-slate-900">{label}</span>
        <span className="text-emerald-600">{value}</span>
      </div>
    );
  }
  return (
    <div className="flex justify-between">
      <span className="text-slate-700">{label}</span>
      <span
        className={`font-semibold ${
          muted ? "text-slate-400 italic" : "text-slate-900"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CreditCard,
  MapPin,
  Phone,
  User,
  Mail,
  ShieldCheck,
  Truck,
  ArrowLeft,
  NotebookPen,
  Lock,
} from "lucide-react";

import { useCart } from "../../../context/CartContext";
import { useToast } from "../../../context/ToastContext";
import { useAuth } from "../../../auth/AuthProvider";
import { createOrder } from "../../../api/orderApi";

const PLACEHOLDER = "https://placehold.co";
const STORAGE_URL = (
  import.meta.env.VITE_STORAGE_URL || "http://127.0.0"
).replace(/\/+$/, "");

const buildImageUrl = (image) => {
  if (!image) return PLACEHOLDER;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `${STORAGE_URL}/${image}`;
};

export default function Checkout() {
  const navigate = useNavigate();
  const toast = useToast();
  const { user, loading: authLoading } = useAuth(); // 2. Récupérez l'utilisateur connecté et l'état de chargement
  const { items, loading: cartLoading, subtotal, delivery, total, refresh } =
    useCart();

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });

    // 3. Pré-remplissage automatique dynamique dès que l'utilisateur est disponible
  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || user.full_name || "",
        phone: user.phone || "",
        email: user.email || "",
        address: user.address || "",
        notes: "",
      });
    }
  }, [user]);


  // 4. Redirection vers le panier si celui-ci est vide (hors période de soumission)
  useEffect(() => {
    if (!cartLoading && items.length === 0 && !submitting) {
      navigate("/cart", { replace: true });
    }
  }, [cartLoading, items.length, navigate, submitting]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.phone.trim()) next.phone = "Phone is required";
    if (!form.address.trim()) next.address = "Delivery address is required";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      };
      if (form.notes.trim()) payload.notes = form.notes.trim();

      const result = await createOrder(payload);
      const order = result?.data ?? result;
      const orderId = order?.id ?? order?.order_id;

      toast.success("Order placed successfully!");
      await refresh();

      const target = orderId
        ? `/orders/success?id=${orderId}`
        : "/orders/success";
      navigate(target, { replace: true });
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Could not place your order. Please try again.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  // Optionnel : Bloquer l'affichage tant que l'application récupère la session utilisateur
  if (authLoading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading session...</div>;
  }

  return (

    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-emerald-700 font-medium mb-6"
        >
          <ArrowLeft size={18} />
          Back to cart
        </Link>

        <h1 className="text-4xl lg:text-5xl font-black mb-2 text-slate-900">
          Checkout
        </h1>
        <p className="text-slate-500 mb-8">
          Review your order and confirm delivery details.
        </p>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
              <h2 className="text-2xl font-bold mb-6 text-slate-900">
                Delivery information
              </h2>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field
                  icon={User}
                  label="Full name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                />
                <Field
                  icon={Phone}
                  label="Phone number"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+237 6XX XXX XXX"
                  required
                  error={errors.phone}
                />
              </div>

              <div className="mt-5">
                <Field
                  icon={Mail}
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>

              <div className="mt-5">
                <label className="font-semibold text-slate-700 mb-2 block">
                  Delivery address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <MapPin size={20} className="absolute left-4 top-4 text-slate-400" />
                  <textarea
                    rows={4}
                    name="address"
                    required
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Street, neighborhood, city, country..."
                    className={`w-full border rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 transition resize-none ${
                      errors.address
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-200 focus:border-emerald-500 focus:ring-emerald-100"
                    }`}
                  />
                </div>
                {errors.address && (
                  <p className="text-red-600 text-sm mt-2">{errors.address}</p>
                )}
              </div>

              <div className="mt-5">
                <label className="font-semibold text-slate-700 mb-2 block">
                  Delivery notes (optional)
                </label>
                <div className="relative">
                  <NotebookPen size={20} className="absolute left-4 top-4 text-slate-400" />
                  <textarea
                    rows={3}
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Landmark, gate code, preferred delivery time..."
                    className="w-full border border-slate-200 rounded-2xl pl-12 pr-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 resize-none transition"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 sticky top-24">
              <h2 className="text-2xl font-bold mb-5 text-slate-900">
                Order summary
              </h2>
              <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <img
                      src={buildImageUrl(item.image)}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover bg-slate-100 flex-shrink-0"
                      onError={(e) => {
                        e.currentTarget.src = PLACEHOLDER;
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 line-clamp-1">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.quantity} × FCFA{" "}
                        {Number(item.price).toLocaleString()}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-slate-900 whitespace-nowrap">
                      FCFA{" "}
                      {(Number(item.price) * Number(item.quantity)).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
              <hr className="my-5 border-slate-200" />
              <div className="space-y-3 text-slate-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">FCFA {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span className="font-semibold">FCFA {delivery.toLocaleString()}</span>
                </div>
              </div>
              <hr className="my-5 border-slate-200" />
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-2xl font-black text-emerald-600">
                  FCFA {total.toLocaleString()}
                </span>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full flex justify-center items-center gap-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white py-5 rounded-2xl font-bold text-lg transition"
              >
                {submitting ? (
                  "Placing order..."
                ) : (
                  <>
                    <CreditCard size={22} />
                    Place order
                  </>
                )}
              </button>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                <Lock size={14} />
                Secure checkout
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
              <div className="flex gap-3">
                <ShieldCheck className="text-emerald-600 flex-shrink-0 mt-0.5" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Safe payments</h3>
                  <p className="text-slate-500 text-xs mt-1 leading-5">All transactions are protected.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Truck className="text-emerald-600 flex-shrink-0 mt-0.5" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Fast delivery</h3>
                  <p className="text-slate-500 text-xs mt-1 leading-5">Delivered directly to your location.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CreditCard className="text-emerald-600 flex-shrink-0 mt-0.5" size={22} />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Easy ordering</h3>
                  <p className="text-slate-500 text-xs mt-1 leading-5">Confirm your order in one click.</p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, error, ...inputProps }) {
  return (
    <div>
      <label className="font-semibold text-slate-700 mb-2 block">
        {label}
        {inputProps.required && <span className="text-red-500"> *</span>}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
        )}
        <input
          {...inputProps}
          className={`w-full border rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 transition ${
            error
              ? "border-red-400 focus:border-red-500 focus:ring-red-100"
              : "border-slate-200 focus:border-emerald-500 focus:ring-emerald-100"
          }`}
        />
      </div>
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </div>
  );
}

import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  ShoppingBag,
  ArrowRight,
  Plus,
  Minus,
  ArrowLeft,
} from "lucide-react";

import EmptyState from "../../../components/shop/EmptyState";
import { useCart } from "../../../context/CartContext";

const PLACEHOLDER = "https://placehold.co";
const STORAGE_URL = (
  import.meta.env.VITE_STORAGE_URL || "http://127.0.0"
).replace(/\/+$/, "");

const buildImageUrl = (image) => {
  if (!image) return PLACEHOLDER;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `${STORAGE_URL}/${image}`;
};

export default function Cart() {
  const navigate = useNavigate();
  const {
    items,
    loading,
    subtotal,
    delivery,
    total,
    updateQuantity,
    decrementQuantity,
    removeItem,
    clearAll,
  } = useCart();

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="space-y-5 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-slate-200 rounded-3xl h-40" />
          ))}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen flex justify-center items-center px-6">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Browse our pet shop and discover amazing products."
          actionLabel="Continue shopping"
          onAction={() => navigate("/shop")}
        />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-emerald-700 font-medium mb-6"
        >
          <ArrowLeft size={18} />
          Continue shopping
        </Link>

        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <h1 className="text-4xl lg:text-5xl font-black text-slate-900">
            Shopping cart
          </h1>
          <button
            onClick={() => {
              if (window.confirm("Clear all items from your cart?")) clearAll();
            }}
            className="inline-flex items-center gap-2 text-red-600 hover:bg-red-50 px-4 py-2 rounded-xl font-semibold transition"
          >
            <Trash2 size={18} />
            Clear cart
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const image = buildImageUrl(item.image);
              const lineTotal = Number(item.price) * Number(item.quantity);
              const stockCap = Number(item.stock) || Infinity;
              const canIncrease = item.quantity < stockCap;
              const productHref = item.product_id
                ? `/shop/${item.product_id}`
                : "/shop";

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 flex gap-5 hover:shadow-md transition"
                >
                  <Link to={productHref} className="flex-shrink-0">
                    <img
                      src={image}
                      alt={item.name}
                      className="w-32 h-32 rounded-2xl object-cover bg-slate-100"
                      onError={(e) => {
                        e.currentTarget.src = PLACEHOLDER;
                      }}
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={productHref} className="hover:text-emerald-700">
                      <h2 className="text-xl font-bold text-slate-900 line-clamp-2">
                        {item.name}
                      </h2>
                    </Link>
                    <p className="text-emerald-600 font-bold mt-2">
                      FCFA {Number(item.price).toLocaleString()}{" "}
                      <span className="text-slate-400 font-normal text-sm">each</span>
                    </p>

                    <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
                      <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
                        <button
                          onClick={() => decrementQuantity(item.id, item.quantity)}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 rounded-lg bg-white hover:bg-slate-200 transition flex items-center justify-center shadow-sm"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-10 text-center font-bold text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => canIncrease && updateQuantity(item.id, item.quantity + 1)}
                          disabled={!canIncrease}
                          aria-label="Increase quantity"
                          className="w-9 h-9 rounded-lg bg-white hover:bg-slate-200 transition flex items-center justify-center shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400 font-medium">Subtotal</p>
                        <p className="text-xl font-black text-emerald-600">
                          FCFA {lineTotal.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {Number.isFinite(stockCap) && item.quantity >= stockCap && (
                      <p className="text-xs text-amber-600 mt-2">
                        Maximum available stock reached.
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                    className="w-11 h-11 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition flex items-center justify-center self-start"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })}
          </div>

          <div>
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 sticky top-24 space-y-5">
              <h2 className="text-2xl font-bold text-slate-900">Order summary</h2>
              <div className="flex justify-between text-slate-700">
                <span>Subtotal</span>
                <span className="font-semibold">FCFA {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>Delivery</span>
                <span className="font-semibold">FCFA {delivery.toLocaleString()}</span>
              </div>
              <hr className="border-slate-200" />
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-2xl font-black text-emerald-600">
                  FCFA {total.toLocaleString()}
                </span>
              </div>
              <button
                onClick={() => navigate("/checkout")}
                className="w-full flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-5 rounded-2xl font-bold text-lg transition"
              >
                Proceed to checkout <ArrowRight size={20} />
              </button>
              <p className="text-xs text-slate-400 text-center">
                Delivery fee may be recalculated at checkout.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm py-20 px-8 text-center">
      {Icon && <Icon size={72} className="mx-auto text-slate-300 mb-5" />}
      <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
      {description && (
        <p className="text-slate-500 mt-3 max-w-md mx-auto leading-6">
          {description}
        </p>
      )}
      {actionLabel && (
        <button
          onClick={onAction}
          className="mt-8 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-semibold transition"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

import { Link } from "react-router-dom";
import { Eye, ShoppingCart } from "lucide-react";

import { useCart } from "../../context/CartContext";

const PLACEHOLDER = "https://placehold.co/400x400?text=Pet+Product";

export default function ProductCard({ product, compact = false }) {
  const { addItem } = useCart();

  const imageUrl = product.image_url || PLACEHOLDER;
  const outOfStock = Number(product.stock) <= 0;
  const categoryName = product.category?.name || null;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addItem(product, 1);
  };

  return (
    <Link
      to={`/shop/products/${product.id}`}
      className="group block bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative bg-slate-50 aspect-square overflow-hidden">
        <img
          src={imageUrl}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.src = PLACEHOLDER;
          }}
        />
        {outOfStock && (
          <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            Out of stock
          </span>
        )}
        {!outOfStock && product.stock <= 5 && (
          <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Only {product.stock} left
          </span>
        )}
        {categoryName && (
          <span className="absolute top-3 right-3 bg-white/90 backdrop-blur text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
            {categoryName}
          </span>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-900 line-clamp-1">
          {product.name}
        </h3>
        {!compact && (
          <p className="text-sm text-slate-500 mt-2 line-clamp-2 leading-5 min-h-[2.5rem]">
            {product.description}
          </p>
        )}

        <div className="flex items-end justify-between mt-4">
          <div>
            <p className="text-xs text-slate-400 font-medium">Price</p>
            <p className="text-2xl font-black text-emerald-600">
              FCFA {Number(product.price).toLocaleString()}
            </p>
          </div>
          {product.rating != null && (
            <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
              ★ {Number(product.rating).toFixed(1)}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 mt-5">
          <span className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 rounded-xl font-semibold text-sm transition">
            <Eye size={16} />
            View
          </span>
          <button
            onClick={handleAdd}
            disabled={outOfStock}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition ${
              outOfStock
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-emerald-600 hover:bg-emerald-700 text-white"
            }`}
          >
            <ShoppingCart size={16} />
            Add
          </button>
        </div>
      </div>
    </Link>
  );
}

const STYLES = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  processing: "bg-blue-100 text-blue-800 border-blue-200",
  confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  shipped: "bg-indigo-100 text-indigo-800 border-indigo-200",
  out_for_delivery: "bg-indigo-100 text-indigo-800 border-indigo-200",
  delivered: "bg-emerald-100 text-emerald-800 border-emerald-200",
  completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
  canceled: "bg-red-100 text-red-700 border-red-200",
  failed: "bg-red-100 text-red-700 border-red-200",
};

const LABELS = {
  out_for_delivery: "Out for delivery",
};

export default function StatusBadge({ status = "pending", size = "md" }) {
  const key = String(status).toLowerCase().replace(/\s+/g, "_");
  const cls =
    STYLES[key] || "bg-slate-100 text-slate-700 border-slate-200";

  const sizeCls =
    size === "sm"
      ? "px-2.5 py-1 text-xs"
      : size === "lg"
      ? "px-5 py-2.5 text-sm"
      : "px-4 py-2 text-sm";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border font-semibold capitalize ${cls} ${sizeCls}`}
    >
      <span className="h-2 w-2 rounded-full bg-current opacity-70" />
      {LABELS[key] || status}
    </span>
  );
}

export default function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden animate-pulse">
      <div className="aspect-square bg-slate-200" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-slate-200 rounded w-3/4" />
        <div className="h-3 bg-slate-200 rounded w-full" />
        <div className="h-3 bg-slate-200 rounded w-5/6" />
        <div className="flex justify-between items-end pt-2">
          <div className="h-7 bg-slate-200 rounded w-24" />
        </div>
        <div className="grid grid-cols-2 gap-2 pt-3">
          <div className="h-9 bg-slate-200 rounded-xl" />
          <div className="h-9 bg-slate-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

let counter = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const handle = timers.current.get(id);
    if (handle) {
      clearTimeout(handle);
      timers.current.delete(id);
    }
  }, []);

  const show = useCallback(
    (message, type = "success", duration = 3000) => {
      counter += 1;
      const id = `toast-${Date.now()}-${counter}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      const handle = setTimeout(() => dismiss(id), duration);
      timers.current.set(id, handle);
      return id;
    },
    [dismiss]
  );

  const api = useMemo(
    () => ({
      show,
      success: (msg) => show(msg, "success"),
      error: (msg) => show(msg, "error"),
      info: (msg) => show(msg, "info"),
      dismiss,
    }),
    [show, dismiss]
  );

  const iconFor = (type) => {
    if (type === "error") return <XCircle size={20} className="text-red-600" />;
    if (type === "info") return <Info size={20} className="text-blue-600" />;
    return <CheckCircle2 size={20} className="text-emerald-600" />;
  };

  const stylesFor = (type) => {
    if (type === "error") return "bg-red-50 border-red-200 text-red-800";
    if (type === "info") return "bg-blue-50 border-blue-200 text-blue-800";
    return "bg-emerald-50 border-emerald-200 text-emerald-800";
  };

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        aria-live="polite"
        className="fixed top-20 right-6 z-[100] flex flex-col gap-3 w-[320px] max-w-[calc(100vw-3rem)] pointer-events-none"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-lg backdrop-blur transition-all ${stylesFor(
              t.type
            )}`}
            role="status"
          >
            <div className="mt-0.5">{iconFor(t.type)}</div>
            <p className="flex-1 text-sm font-medium leading-5">{t.message}</p>
            <button
              onClick={() => dismiss(t.id)}
              className="text-current/60 hover:text-current"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      show: () => {},
      success: () => {},
      error: () => {},
      info: () => {},
      dismiss: () => {},
    };
  }
  return ctx;
};

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import * as cartApi from "../api/cartApi";
import { useToast } from "./ToastContext";

const CartContext = createContext(null);

const DELIVERY_FEE = 2500; // Mirror of backend default; backend will override when available.

export const CartProvider = ({ children }) => {
  const toast = useToast();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      const data = await cartApi.getCart();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load cart", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // ---- Optimistic mutation helpers -------------------------------------

  const addItem = useCallback(
    async (product, quantity = 1) => {
      const productId = product.id ?? product.productId;
      if (!productId) return;

      const prev = items;
      const existing = prev.find((i) => i.productId === productId);

      let next;
      if (existing) {
        next = prev.map((i) =>
          i.productId === productId
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      } else {
        next = [
          ...prev,
          {
            id: `optimistic-${Date.now()}`,
            productId,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            image_url: product.image_url,
            stock: product.stock ?? 0,
            quantity,
          },
        ];
      }
      setItems(next);

      try {
        await cartApi.addToCart(productId, quantity);
        await refresh(); // Sync with backend (real ids, server quantities)
        toast.success(`Added to cart`);
      } catch (err) {
        setItems(prev); // Rollback
        toast.error("Could not add to cart");
        throw err;
      }
    },
    [items, refresh, toast]
  );

  const updateQuantity = useCallback(
    async (id, quantity) => {
      if (quantity < 1) return;
      const prev = items;
      setItems((curr) =>
        curr.map((i) => (i.id === id ? { ...i, quantity } : i))
      );
      try {
        await cartApi.updateCartQuantity(id, quantity);
        toast.success("Cart updated");
      } catch (err) {
        setItems(prev);
        toast.error("Could not update quantity");
        throw err;
      }
    },
    [items, toast]
  );

  const decrementQuantity = useCallback(
    async (id, currentQty) => {
      if (currentQty <= 1) {
        return removeItem(id);
      }
      return updateQuantity(id, currentQty - 1);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [updateQuantity]
  );

  const removeItem = useCallback(
    async (id) => {
      const prev = items;
      setItems((curr) => curr.filter((i) => i.id !== id));
      try {
        await cartApi.removeFromCart(id);
        toast.success("Item removed");
      } catch (err) {
        setItems(prev);
        toast.error("Could not remove item");
        throw err;
      }
    },
    [items, toast]
  );

  const clearAll = useCallback(async () => {
    const prev = items;
    setItems([]);
    try {
      await cartApi.clearCart();
      toast.success("Cart cleared");
    } catch (err) {
      setItems(prev);
      toast.error("Could not clear cart");
      throw err;
    }
  }, [items, toast]);

  // ---- Derived values ---------------------------------------------------

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce(
    (sum, i) => sum + Number(i.price) * Number(i.quantity),
    0
  );
  const delivery = items.length > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  const value = useMemo(
    () => ({
      items,
      loading,
      refresh,
      addItem,
      updateQuantity,
      decrementQuantity,
      removeItem,
      clearAll,
      itemCount,
      subtotal,
      delivery,
      total,
    }),
    [
      items,
      loading,
      refresh,
      addItem,
      updateQuantity,
      decrementQuantity,
      removeItem,
      clearAll,
      itemCount,
      subtotal,
      delivery,
      total,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within <CartProvider>");
  }
  return ctx;
};

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'

createRoot(document.getElementById('root')).render(
    <ToastProvider>
        <CartProvider>
            <App />
        </CartProvider>
    </ToastProvider>
)

import apiClient from "./apiClient";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

/**
 * Normalize a raw cart line.
 * Backend returns:
 *   { id, productId, quantity, product: { id, name, image, price, stock } }
 *
 * We flatten it so the UI never sees a nested `product` object.
 */
export const normalizeCartItem = (raw) => {
  if (!raw) return null;
  const product = raw.product || {};
  return {
    id: raw.id,
    // ✅ camelCase, matches backend response
    productId: raw.productId ?? product.id ?? null,
    name: raw.name ?? product.name ?? "Product",
    image: raw.image ?? product.image ?? null,
    image_url: raw.image_url
      ?? (product.image ? `${import.meta.env.VITE_STORAGE_URL || "http://127.0.0.1:8000/storage/"}${product.image.startsWith("http") ? "" : "/"}${product.image}` : null),
    price: Number(raw.price ?? product.price ?? 0),
    stock: Number(raw.stock ?? product.stock ?? 0),
    quantity: Number(raw.quantity ?? 1),
  };
};

const normalizeList = (data) =>
  (Array.isArray(data) ? data : []).map(normalizeCartItem);

export const getCart = async () => {
  const res = await apiClient.get("/cart");
  return normalizeList(unwrap(res));
};

/**
 * ✅ FIXED: Backend expects productId (camelCase), not product_id.
 */
export const addToCart = async (productId, quantity = 1) => {
  const res = await apiClient.post("/cart", {
    productId: Number(productId),
    quantity: Number(quantity),
  });
  return normalizeCartItem(unwrap(res));
};

/**
 * ✅ FIXED: Same — backend expects productId.
 */
export const buyNow = async (productId, quantity = 1) => {
  const res = await apiClient.post("/cart/buy-now", {
    productId: Number(productId),
    quantity: Number(quantity),
  });
  return unwrap(res);
};

export const updateCartQuantity = async (id, quantity) => {
  try {
    // 🟢 Trouver l'élément dans le panier pour récupérer son productId réel
    const currentCart = await getCart();
    const currentItem = currentCart.find(item => item.id === id);
    const targetProductId = currentItem?.productId;

    if (!targetProductId) {
      throw new Error("Product ID not found for this cart item");
    }

    // 🟢 Utilisation de la route POST standard /cart attendue par votre backend
    const res = await apiClient.post("/cart", {
      productId: Number(targetProductId),
      quantity: Number(quantity),
    });
    return normalizeCartItem(unwrap(res));
  } catch (err) {
    if (err?.response?.status === 404 || err?.response?.status === 405) {
      return { id, quantity };
    }
    throw err;
  }
};


export const removeFromCart = async (id) => {
  const res = await apiClient.delete(`/cart/${id}`);
  return unwrap(res);
};

export const clearCart = async () => {
  try {
    const res = await apiClient.delete("/cart");
    return unwrap(res);
  } catch (err) {
    if (err?.response?.status === 404 || err?.response?.status === 405) {
      return null;
    }
    throw err;
  }
};

export const getCartCount = async () => {
  const cart = await getCart();
  return cart.reduce((sum, item) => sum + item.quantity, 0);
};

import apiClient from "./apiClient";
import { buildImageUrl } from "./shopApi";

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const normalizeOrderItem = (raw) => {
  if (!raw) return null;
  const image = raw.image || null;
  const unitPrice = Number(raw.unit_price ?? raw.price ?? 0);
  const quantity = Number(raw.quantity ?? 1);
  return {
    id: raw.id,
    product_id: raw.product_id,
    name: raw.name || null,
    image,
    image_url: buildImageUrl(image),
    quantity,
    unit_price: unitPrice,
    line_total: Number(raw.line_total ?? unitPrice * quantity),
  };
};

export const normalizeOrder = (raw) => {
  if (!raw) return null;
  const items = (raw.items || []).map(normalizeOrderItem);
  const subtotal =
    raw.subtotal != null
      ? Number(raw.subtotal)
      : items.reduce((s, i) => s + i.line_total, 0);
  const delivery_fee = Number(raw.delivery_fee ?? 0);
  const total =
    raw.total != null
      ? Number(raw.total)
      : Number((subtotal + delivery_fee).toFixed(2));

  return {
    id: raw.id,
    status: raw.status || "pending",
    total,
    subtotal,
    delivery_fee,
    items,
    items_count: raw.items_count ?? items.length,
    customer: raw.customer || null,
    phone: raw.phone || null,
    address: raw.address || null,
    notes: raw.notes || null,
    payment_method: raw.payment_method || null,
    created_at: raw.created_at || raw.date || null,
    estimated_delivery: raw.estimated_delivery || null,
    timeline: Array.isArray(raw.timeline) ? raw.timeline : [],
  };
};

export const createOrder = async (payload) => {
  const res = await apiClient.post("/orders", payload);
  return normalizeOrder(unwrap(res));
};

export const getOrders = async () => {
  const res = await apiClient.get("/orders");
  const data = unwrap(res);
  return (Array.isArray(data) ? data : []).map(normalizeOrder);
};

export const getOrder = async (id) => {
  const res = await apiClient.get(`/orders/${id}`);
  return normalizeOrder(unwrap(res));
};

import apiClient from "./apiClient";

const STORAGE_URL = (
  import.meta.env.VITE_STORAGE_URL || "http://127.0.0.1:8000/storage/"
).replace(/\/+$/, "");

export const buildImageUrl = (image) => {
  if (!image) return null;
  if (typeof image !== "string") return null;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  if (image.startsWith("/")) return image;
  return `${STORAGE_URL}/${image}`;
};

export const normalizeProduct = (raw) => {
  if (!raw) return null;
  const image = raw.image || raw.image_url || null;
  return {
    id: raw.id,
    category_id: raw.category_id ?? raw.category?.id ?? null,
    category: raw.category
      ? { id: raw.category.id, name: raw.category.name }
      : null,
    name: raw.name || "Unnamed product",
    description: raw.description || "",
    ingredients: raw.ingredients || null,
    usage: raw.usage || null,
    weight: raw.weight || null,
    brand: raw.brand || null,
    rating: raw.rating ?? null,
    price: Number(raw.price ?? 0),
    stock: Number(raw.stock ?? 0),
    image,
    image_url: buildImageUrl(image),
    relatedProducts: Array.isArray(raw.relatedProducts)
      ? raw.relatedProducts
      : Array.isArray(raw.related_products)
      ? raw.related_products
      : [],
    created_at: raw.created_at || null,
    updated_at: raw.updated_at || null,
  };
};

export const normalizeCategory = (raw) => {
  if (!raw) return null;
  return {
    id: raw.id,
    name: raw.name || "Category",
    description: raw.description || "",
  };
};

const unwrap = (res) => res?.data?.data ?? res?.data ?? res;

export const getProducts = async (params = {}) => {
  const cleanParams = {};
  if (params.search) cleanParams.search = params.search;
  if (params.category && params.category !== "all")
    cleanParams.category = params.category;
  if (params.sort) cleanParams.sort = params.sort;

  const res = await apiClient.get("/products", { params: cleanParams });
  const data = unwrap(res);
  return (Array.isArray(data) ? data : []).map(normalizeProduct);
};

export const getProduct = async (id) => {
  const res = await apiClient.get(`/products/${id}`);
  return normalizeProduct(unwrap(res));
};

export const getRelatedProducts = async (id) => {
  try {
    const res = await apiClient.get(`/products/${id}/related`);
    const data = unwrap(res);
    return (Array.isArray(data) ? data : []).map(normalizeProduct);
  } catch {
    return [];
  }
};

export const getCategories = async () => {
  const res = await apiClient.get("/categories");
  const data = unwrap(res);
  return (Array.isArray(data) ? data : []).map(normalizeCategory);
};