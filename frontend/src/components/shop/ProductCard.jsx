import { useState, useEffect } from "react"; // 1. Ajout de useState et useEffect
import { Link } from "react-router-dom";
import { Eye, ShoppingCart } from "lucide-react";

import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

// 2. Définition ou import de l'image de remplacement par défaut
const PLACEHOLDER = "https://placeholder.com"; 

export default function ProductCard({ product, compact = false }) {
  const { addItem, items: cartItems } = useCart();
  const toast = useToast();

  const productId = product.id ?? product.productId;
  const cartItem = cartItems.find((item) => String(item.productId) === String(productId));
  const inCartQty = cartItem?.quantity ?? 0;
  const availableStock = Math.max(Number(product.stock ?? 0) - inCartQty, 0);
  const isFullyInCart = availableStock <= 0;

  // Extraction sécurisée de l'image depuis l'objet product
  const imageUrl = product.image_url || product.image_url; 

  // Initialisation de l'état avec la valeur actuelle
  const [imgSrc, setImgSrc] = useState(imageUrl || PLACEHOLDER);

  // 3. Synchronise l'image si l'objet product change après le premier rendu
  useEffect(() => {
    setImgSrc(imageUrl || PLACEHOLDER);
  }, [imageUrl]);

  const outOfStock = Number(product.stock) <= 0;
  const categoryName = product.category?.name || null;
  const canAdd = !outOfStock && !isFullyInCart;
  const remainingText = isFullyInCart
    ? "No more stock available for this product."
    : `Only ${availableStock} item${availableStock === 1 ? "" : "s"} remaining in stock.`;

  const handleAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!canAdd) {
      toast.error(remainingText);
      return;
    }

    try {
      await addItem(product, 1);
      toast.success(`${product.name} added to cart!`);
    } catch (err) {
      toast.error("Could not add item to cart. Please try again.");
    }
  };

  return (
    <Link
      to={`/shop/products/${product.id}`}
      className="group block bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Conteneur Image ajusté (Retrait du doublon de classe 'group') */}
      <div className="relative bg-slate-100 aspect-square overflow-hidden">
        <img
          src={imgSrc}
          alt={product.name}
          loading="lazy"
          width="500"
          height="500"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.onerror = null; 
            setImgSrc(PLACEHOLDER);
          }}
        />
        
        {/* Conteneur des Badges pour éviter les chevauchements */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
          <div className="flex flex-col gap-1">
            {outOfStock && (
              <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-sm">
                Out of stock
              </span>
            )}
            {!outOfStock && product.stock <= 5 && (
              <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-sm">
                Only {product.stock} left
              </span>
            )}
          </div>
          {categoryName && (
            <span className="bg-white/90 backdrop-blur text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full truncate shadow-sm max-w-[140px]" title={categoryName}>
              {categoryName}
            </span>
          )}
        </div>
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
        {inCartQty > 0 && (
          <p className="text-xs text-slate-500 mt-3">
            In cart: <span className="font-semibold text-slate-900">{inCartQty}</span>
          </p>
        )}

        <div className="grid grid-cols-2 gap-2 mt-5">
          <span className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 rounded-xl font-semibold text-sm transition—all">
            <Eye size={16} />
            View
          </span>
          <button
            onClick={handleAdd}
            disabled={!canAdd}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all ${
              !canAdd
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-emerald-600 hover:bg-emerald-700 text-white"
            }`}
          >
            <ShoppingCart size={16} />
            {inCartQty > 0 ? "Add more" : "Add"}
          </button>
        </div>
      </div>
    </Link>
  );
}
