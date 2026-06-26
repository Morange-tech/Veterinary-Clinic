import { useState } from "react";
import { X } from "lucide-react";

export default function VeterinarianFormModal({
  isOpen,
  onClose,
  onSubmit,
  veterinarian,
}) {
  const defaultForm = {
    first_name: "",
    last_name: "",
    specialty: "",
    years_experience: "",
    phone: "",
    image_url: "",
    bio: "",
    is_available: true,
  };

  const [form, setForm] = useState(() =>
    veterinarian ? { ...veterinarian } : { ...defaultForm }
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
        className="bg-white rounded-2xl w-full max-w-3xl p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {veterinarian ? "Edit Veterinarian" : "Add Veterinarian"}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {veterinarian ? "Update veterinarian details" : "Add a new veterinarian to your clinic"}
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

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              value={form.first_name}
              onChange={handleChange}
              className={inputClass}
            />
            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              value={form.last_name}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <input
            type="text"
            name="specialty"
            placeholder="Specialty"
            value={form.specialty}
            onChange={handleChange}
            className={inputClass}
          />

          <div className="grid md:grid-cols-2 gap-5">
            <input
              type="number"
              name="years_experience"
              placeholder="Years Experience"
              value={form.years_experience}
              onChange={handleChange}
              className={inputClass}
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <input
            type="text"
            name="image_url"
            placeholder="Image URL"
            value={form.image_url}
            onChange={handleChange}
            className={inputClass}
          />

          <textarea
            rows="4"
            name="bio"
            placeholder="Biography"
            value={form.bio}
            onChange={handleChange}
            className={inputClass}
          />

          <label className="flex items-center gap-3 cursor-pointer">
            <div className="relative inline-flex">
              <input
                type="checkbox"
                checked={form.is_available}
                onChange={() => setForm({ ...form, is_available: !form.is_available })}
                className="peer sr-only"
              />
              <span className="w-11 h-6 bg-slate-200 rounded-full peer-checked:bg-emerald-500 transition-colors duration-200" />
              <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 peer-checked:translate-x-5" />
            </div>
            <span className="text-sm font-medium text-slate-700">Available</span>
          </label>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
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
              Save Veterinarian
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}