import {
  Pencil,
  Trash2,
} from "lucide-react";

export default function ProductCard({
  product,
  onEdit,
  onDelete,
}) {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      border
      overflow-hidden
      hover:shadow-lg
      transition-all
    "
    >
      <div className="h-48 bg-slate-100">
        <img
          src={product.image_url}
          alt={product.name}
          className="
          w-full
          h-full
          object-cover
        "
        />
      </div>

      <div className="p-6">
        <div className="flex justify-between">
          <h3 className="font-bold text-xl">
            {product.name}
          </h3>

          <span
            className={`px-3 py-1 rounded-full text-xs ${
              product.is_active
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {product.is_active
              ? "Active"
              : "Inactive"}
          </span>
        </div>

        <p className="text-slate-500 mt-2">
          {product.category}
        </p>

        <p className="mt-4 text-sm text-slate-600">
          {product.description}
        </p>

        <div className="mt-5 flex justify-between">
          <span className="font-bold text-lg">
            FCFA {product.price}
          </span>

          <span
            className={`font-medium ${
              product.stock <= 5
                ? "text-red-600"
                : "text-emerald-600"
            }`}
          >
            Stock: {product.stock}
          </span>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() =>
              onEdit(product)
            }
            className="
            flex-1
            bg-blue-50
            text-blue-700
            py-2
            rounded-xl
            flex
            justify-center
            gap-2
          "
          >
            <Pencil size={16} />
            Edit
          </button>

          <button
            onClick={() =>
              onDelete(product.id)
            }
            className="
            flex-1
            bg-red-50
            text-red-700
            py-2
            rounded-xl
            flex
            justify-center
            gap-2
          "
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

