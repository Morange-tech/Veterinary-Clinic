import { useState } from "react";
import { X } from "lucide-react";

export default function ProductFormModal({
  isOpen,
  onClose,
  onSubmit,
  product,
}) {
  const defaultForm = {
    name: "",
    category: "",
    price: "",
    stock: "",
    image_url: "",
    description: "",
    is_active: true,
  };

  const [form, setForm] = useState(() =>
    product
      ? {
          name: product.name || "",
          category: product.category || "",
          price: product.price || "",
          stock: product.stock || "",
          image_url: product.image_url || "",
          description: product.description || "",
          is_active: product.is_active ?? true,
        }
      : { ...defaultForm }
  );

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  const inputClass =
    "w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200";

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {product ? "Edit Product" : "Add Product"}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {product ? "Update product details" : "Add a new product to your inventory"}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            value={form.name}
            placeholder="Product Name"
            onChange={handleChange}
            className={inputClass}
          />

          <input
            name="category"
            value={form.category}
            placeholder="Category"
            onChange={handleChange}
            className={inputClass}
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              name="price"
              value={form.price}
              placeholder="Price"
              onChange={handleChange}
              className={inputClass}
            />

            <input
              name="stock"
              value={form.stock}
              placeholder="Stock"
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <input
            name="image_url"
            value={form.image_url}
            placeholder="Image URL"
            onChange={handleChange}
            className={inputClass}
          />

          <textarea
            rows="4"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className={inputClass}
          />

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium shadow-sm shadow-emerald-200 active:scale-[0.98] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              {product ? "Update Product" : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}