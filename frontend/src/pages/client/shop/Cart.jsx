import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  ShoppingBag,
  ArrowRight,
  Plus,
  Minus,
  ArrowLeft,
} from "lucide-react";

import { useCart } from "../../../context/CartContext";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";
import EmptyState from "../../../components/ui/EmptyState";

const PLACEHOLDER = "https://placehold.co";
const STORAGE_URL = (
  import.meta.env.VITE_STORAGE_URL
).replace(/\/+$/, "");

const buildImageUrl = (image) => {
  if (!image) return PLACEHOLDER;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `${STORAGE_URL}/${image}`;
};

export default function Cart() {
  const navigate = useNavigate();
  const [showClearDialog, setShowClearDialog] = useState(false);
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
          type="cart"
          title="Your cart is empty"
          description="Browse our pet shop and discover amazing products for your pets."
          primaryAction={{
            label: "Continue shopping",
            onClick: () => navigate("/shop"),
          }}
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
            onClick={() => setShowClearDialog(true)}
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
              
              // ✅ FIXED: Utilisation de productId pour l'URL de redirection
              const productHref = item.productId
                ? `/shop/products/${item.productId}`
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
                        Stock limit reached — only {stockCap} item{stockCap === 1 ? "" : "s"} available.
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
                <span>Standard Delivery</span>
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
                onClick={() => navigate("/checkout?step=delivery")}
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

      <ConfirmDialog
        open={showClearDialog}
        title="Clear your cart?"
        message="All items in your cart will be removed. This action cannot be undone."
        confirmLabel="Clear cart"
        cancelLabel="Keep shopping"
        variant="danger"
        onConfirm={() => {
          setShowClearDialog(false);
          clearAll();
        }}
        onCancel={() => setShowClearDialog(false)}
      />
    </div>
  );
}
