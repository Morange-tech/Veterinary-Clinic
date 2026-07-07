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
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import PageMeta from "../../../components/seo/PageMeta";

const PLACEHOLDER = "https://placehold.co/700x700?text=Pet+Product";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Cart context gives us optimistic add with rollback + badge updates.
  const { addItem, items: cartItems } = useCart();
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

  const productId = product ? String(product.id ?? product.productId) : null;
  const cartItem = cartItems.find((item) => String(item.productId) === productId);
  const inCartQty = cartItem?.quantity ?? 0;
  const availableStock = product ? Math.max(Number(product.stock ?? 0) - inCartQty, 0) : 0;
  const outOfStock = !product || availableStock <= 0;
  const maxQty = Math.max(availableStock, 1);

  const handleAddToCart = async () => {
    if (!product || outOfStock) {
      return;
    }
    try {
      setAdding(true);
      await addItem(product, quantity);

      // Inline confirmation (badge updates automatically via CartContext).
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1800);

      toast.success(`Added ${quantity} × ${product.name} to cart`);
    } catch {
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
      navigate("/checkout?step=delivery");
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
          <div className="h-137.5 rounded-3xl bg-slate-200" />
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
      <PageMeta title={product.name} description={product.description} />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            { label: product.name },
          ]}
        />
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
                      ? "No stock available"
                      : `${availableStock} item${availableStock === 1 ? "" : "s"} available`}

              </span>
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

                  <div>
                    <span className="text-sm text-slate-500 block">
                      Subtotal:{" "}
                      <span className="font-bold text-emerald-600">
                        FCFA{" "}
                        {(Number(product.price) * quantity).toLocaleString()}
                      </span>
                    </span>
                    {inCartQty > 0 && (
                      <span className="text-sm text-slate-500 mt-2 block">
                        Already in cart: <span className="font-semibold text-slate-900">{inCartQty}</span>
                      </span>
                    )}
                  </div>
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

  const base = (import.meta.env.VITE_STORAGE_URL || "http://127.0.0.1:8000/storage").replace(/\/$/, "");

  return `${base}/${image.replace(/^\/+/, "")}`;
}

function categoryLabel(product, categories) {
  const found = categories.find((c) => c.id === product.category_id);
  return found?.name || "General";
}
