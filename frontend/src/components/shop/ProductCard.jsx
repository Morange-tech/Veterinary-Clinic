import { ShoppingCart } from "lucide-react";

export default function ProductCard({
  product,
}) {
  return (
    <div className="bg-white rounded-3xl border overflow-hidden">

      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h3 className="font-semibold text-lg">
          {product.name}
        </h3>

        <p className="text-slate-500 mt-2 text-sm line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-5">

          <span className="text-emerald-600 font-bold text-xl">
            FCFA {product.price}
          </span>

          <button
            className="
              bg-emerald-600
              hover:bg-emerald-700
              text-white
              p-3
              rounded-xl
            "
          >
            <ShoppingCart size={18} />
          </button>

        </div>

      </div>

    </div>
  );
}