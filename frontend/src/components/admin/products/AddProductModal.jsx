import { useState } from "react";
import { X, Package, Building2, Tag, DollarSign, Layers, Image } from "lucide-react";

const EMPTY_FORM = {
  name: "",
  company: "",
  category: "",
  price: "",
  stock: "",
  clinicName: "",
  image: "",
};

const required = ["name", "company", "category", "price", "stock", "clinicName"];

const categories = ["Food", "Medication", "Toys", "Accessories", "Hygiene", "Supplements", "Behavior"];

const availableClinics = [
  "VetCare Bonanjo",
  "VetCare Yaoundé",
  "VetCare Bonabert",
  "VetCare Bafoussam",
  "VetCare Limbe",
  "VetCare Bamenda",
];

export default function AddProductModal({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    required.forEach((field) => {
      if (!formData[field]?.toString().trim()) {
        newErrors[field] = "This field is required";
      }
    });
    if (formData.price && (isNaN(Number(formData.price)) || Number(formData.price) <= 0)) {
      newErrors.price = "Enter a valid price";
    }
    if (formData.stock && (isNaN(Number(formData.stock)) || Number(formData.stock) < 0)) {
      newErrors.stock = "Enter a valid stock quantity";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    try {
      const newProduct = {
        ...formData,
        id: Date.now(),
        price: Number(formData.price),
        stock: Number(formData.stock),
        clinicId: null,
        clinicStatus: "active",
        image:
          formData.image ||
          `https://placehold.co/300x300/17AE86/FFFFFF?text=${encodeURIComponent(formData.name.slice(0, 10))}`,
      };
      await onAdd(newProduct);
      setFormData(EMPTY_FORM);
      setErrors({});
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (isSubmitting) return;
    setFormData(EMPTY_FORM);
    setErrors({});
    onClose();
  };

  const inputCls = (field) =>
    `w-full rounded-xl border ${errors[field] ? "border-red-400 bg-red-50" : "border-slate-200 bg-white"} px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all duration-200`;

  const labelCls = "flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={handleClose} aria-hidden="true" />

      <div className="relative w-full max-w-lg max-h-[92vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-100">
        {/* Loading Overlay */}
        {isSubmitting && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm rounded-2xl">
            <div className="w-10 h-10 border-4 border-slate-200 border-t-teal-600 rounded-full animate-spin mb-4" />
            <p className="text-sm font-semibold text-slate-700">Adding product...</p>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center shadow-sm">
              <Package className="text-white w-5 h-5" strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">Add New Product</h2>
              <p className="text-xs text-slate-500">Add a product to a clinic's inventory</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            disabled={isSubmitting}
            aria-label="Close"
            className="p-2 rounded-xl hover:bg-slate-100 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:opacity-50"
          >
            <X size={20} className="text-slate-500" strokeWidth={2} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Product Name */}
            <div className="sm:col-span-2">
              <label className={labelCls}>
                <Package size={16} className="text-amber-600" strokeWidth={2} />
                Product Name <span className="text-red-500">*</span>
              </label>
              <input name="name" value={formData.name} onChange={handleChange} className={inputCls("name")} placeholder="e.g. Royal Canin Adult" />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>

            {/* Company */}
            <div>
              <label className={labelCls}>
                <Building2 size={16} className="text-amber-600" strokeWidth={2} />
                Company <span className="text-red-500">*</span>
              </label>
              <input name="company" value={formData.company} onChange={handleChange} className={inputCls("company")} placeholder="Manufacturer name" />
              {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company}</p>}
            </div>

            {/* Category */}
            <div>
              <label className={labelCls}>
                <Tag size={16} className="text-amber-600" strokeWidth={2} />
                Category <span className="text-red-500">*</span>
              </label>
              <select name="category" value={formData.category} onChange={handleChange} className={inputCls("category")}>
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
            </div>

            {/* Price */}
            <div>
              <label className={labelCls}>
                <DollarSign size={16} className="text-amber-600" strokeWidth={2} />
                Price (FCFA) <span className="text-red-500">*</span>
              </label>
              <input name="price" type="number" min={0} value={formData.price} onChange={handleChange} className={inputCls("price")} placeholder="e.g. 15000" />
              {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
            </div>

            {/* Stock */}
            <div>
              <label className={labelCls}>
                <Layers size={16} className="text-amber-600" strokeWidth={2} />
                Stock Quantity <span className="text-red-500">*</span>
              </label>
              <input name="stock" type="number" min={0} value={formData.stock} onChange={handleChange} className={inputCls("stock")} placeholder="e.g. 50" />
              {errors.stock && <p className="text-xs text-red-500 mt-1">{errors.stock}</p>}
            </div>

            {/* Clinic */}
            <div className="sm:col-span-2">
              <label className={labelCls}>
                <Building2 size={16} className="text-amber-600" strokeWidth={2} />
                Selling Clinic <span className="text-red-500">*</span>
              </label>
              <select name="clinicName" value={formData.clinicName} onChange={handleChange} className={inputCls("clinicName")}>
                <option value="">Select a clinic</option>
                {availableClinics.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.clinicName && <p className="text-xs text-red-500 mt-1">{errors.clinicName}</p>}
            </div>

            {/* Image URL */}
            <div className="sm:col-span-2">
              <label className={labelCls}>
                <Image size={16} className="text-amber-600" strokeWidth={2} />
                Image URL <span className="text-slate-400 font-normal text-xs">(optional)</span>
              </label>
              <input name="image" value={formData.image} onChange={handleChange} className={inputCls("image")} placeholder="https://..." />
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-6 mt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-amber-500 text-white font-semibold text-sm hover:bg-amber-600 transition-all duration-200 disabled:opacity-60 outline-none focus-visible:ring-2 focus-visible:ring-amber-500 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Adding...
                </>
              ) : (
                "Add Product"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
