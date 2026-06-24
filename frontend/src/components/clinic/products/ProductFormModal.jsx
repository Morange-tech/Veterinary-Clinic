import { useState, useEffect } from "react";

export default function ProductFormModal({
  isOpen,
  onClose,
  onSubmit,
  product,
}) {
  
  const [form, setForm] = useState()

  useEffect(() => {
  if (product) {
    setForm({
      name: product.name || "",
      category: product.category || "",
      price: product.price || "",
      stock: product.stock || "",
      image_url: product.image_url || "",
      description: product.description || "",
      is_active: product.is_active ?? true,
    });
  } else {
    setForm({
      name: "",
      category: "",
      price: "",
      stock: "",
      image_url: "",
      description: "",
      is_active: true,
    });
  }
}, [product, isOpen]);

  if (!isOpen) return null;

  const handleChange = (
    e
  ) => {
    const {
      name,
      value,
    } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (
    e
  ) => {
    e.preventDefault();

    onSubmit(form);
  };

  return (
    <div
      className="
      fixed inset-0
      bg-black/40
      flex
      justify-center
      items-center
      z-50
    "
    >
      <div
        className="
        bg-white
        rounded-3xl
        w-full
        max-w-2xl
        p-8
      "
      >
        <h2 className="text-3xl font-bold mb-6">
          {product ? "Edit Product" : "Add Product"}
        </h2>

        <form
          onSubmit={
            handleSubmit
          }
          className="space-y-4"
        >
          <input
            name="name"
            value={form.name}
            placeholder="Product Name"
            onChange={
              handleChange
            }
            className="
            border
            rounded-xl
            p-3
            w-full
          "
          />

          <input
            name="category"
            value={form.category}
            placeholder="Category"
            onChange={
              handleChange
            }
            className="
            border
            rounded-xl
            p-3
            w-full
          "
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              name="price"
              value={form.price}
              placeholder="Price"
              onChange={
                handleChange
              }
              className="
              border
              rounded-xl
              p-3
            "
            />

            <input
              name="stock"
              value={form.stock}
              placeholder="Stock"
              onChange={
                handleChange
              }
              className="
              border
              rounded-xl
              p-3
            "
            />
          </div>

          <input
            name="image_url"
            value={form.image_url}
            placeholder="Image URL"
            onChange={
              handleChange
            }
            className="
            border
            rounded-xl
            p-3
            w-full
          "
          />

          <textarea
            rows="4"
            name="description"
            placeholder="Description"
            onChange={
              handleChange
            }
            className="
            border
            rounded-xl
            p-3
            w-full
          "
          />

          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="
              border
              px-5
              py-3
              rounded-xl
            "
            >
              Cancel
            </button>

            <button
              type="submit"
              className="
              bg-emerald-600
              text-white
              px-5
              py-3
              rounded-xl
            "
            >
              {product ? "Update Product" : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}