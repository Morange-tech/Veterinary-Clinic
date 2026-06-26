import { Pencil, Trash2, Package } from "lucide-react";

export default function ProductCard({
  product,
  onEdit,
  onDelete,
}) {
  const stockStatus =
    product.stock === 0
      ? { label: "Out of Stock", color: "text-red-600" }
      : product.stock <= 5
      ? { label: "Low Stock", color: "text-orange-600" }
      : { label: "In Stock", color: "text-emerald-600" };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md hover:border-slate-200 transition-all duration-200 flex flex-col">
      <div className="h-48 bg-slate-100">
        <img
          src={product.image_url || "https://placehold.co/600x400?text=No+Image"}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-slate-900 truncate">{product.name}</h3>
            <p className="text-sm text-slate-500 mt-0.5 flex items-center gap-1">
              <Package size={14} className="text-slate-400" strokeWidth={2} />
              {product.category}
            </p>
          </div>
          <span
            className={`flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold ${
              product.is_active
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {product.is_active ? "Active" : "Inactive"}
          </span>
        </div>

        <p className="mt-4 text-sm text-slate-600 line-clamp-2">{product.description}</p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-lg font-bold text-slate-900">FCFA {Number(product.price).toLocaleString()}</span>
          <span className={`text-sm font-semibold ${stockStatus.color}`}>
            Stock: {product.stock}
          </span>
        </div>

        <div className="flex gap-3 mt-6 pt-5 border-t border-slate-100">
          <button
            onClick={() => onEdit(product)}
            className="flex-1 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 py-2 rounded-xl flex justify-center items-center gap-2 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <Pencil size={16} strokeWidth={2} />
            Edit
          </button>

          <button
            onClick={() => onDelete(product.id)}
            className="flex-1 bg-white border border-slate-200 text-red-600 hover:bg-red-50 hover:border-red-200 py-2 rounded-xl flex justify-center items-center gap-2 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <Trash2 size={16} strokeWidth={2} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

