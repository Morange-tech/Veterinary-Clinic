import { Link } from "react-router-dom";
import { Eye, ShoppingCart } from "lucide-react";

import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext"; // ✅ Ajout du gestionnaire de toasts

const PLACEHOLDER = "https://placehold.co";

export default function ProductCard({ product, compact = false }) {
  const { addItem } = useCart();
  const toast = useToast(); // ✅ Déclaration du hook de notification

  const imageUrl = product.image_url || PLACEHOLDER;
  const outOfStock = Number(product.stock) <= 0;
  const categoryName = product.category?.name || null;

  const handleAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    
    try {
      await addItem(product, 1);
      toast.success(`${product.name} added to cart!`); // ✅ Message de succès dynamique
    } catch (err) {
      toast.error("Could not add item to cart. Please try again.");
    }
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
