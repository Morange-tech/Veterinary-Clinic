import { useState } from "react";
import { X, User, Mail, Phone, Building2, Shield } from "lucide-react";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  clinic: "",
  role: "Manager",
  avatar: "https://randomuser.me/api/portraits/lego/1.jpg",
};

const required = ["name", "email", "phone", "clinic"];

const availableClinics = [
  "VetCare Bonanjo",
  "VetCare Yaoundé",
  "VetCare Bonabert",
  "VetCare Bafoussam",
  "VetCare Limbe",
  "VetCare Bamenda",
];

export default function AddManagerModal({ isOpen, onClose, onAdd }) {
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
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (formData.phone && !/^[+\d\s()-]{7,20}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid phone number";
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
      const newManager = {
        ...formData,
        id: Date.now(),
        lastOnline: new Date().toISOString(),
        privileges: [],
        clinicId: null,
        clinicStatus: "active",
      };
      await onAdd(newManager);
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
            <p className="text-sm font-semibold text-slate-700">Registering manager...</p>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
              <User className="text-white w-5 h-5" strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">Add New Manager</h2>
              <p className="text-xs text-slate-500">Register a manager for a clinic</p>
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
          <div className="space-y-5">
            {/* Full Name */}
            <div>
              <label className={labelCls}>
                <User size={16} className="text-blue-600" strokeWidth={2} />
                Full Name <span className="text-red-500">*</span>
              </label>
              <input name="name" value={formData.name} onChange={handleChange} className={inputCls("name")} placeholder="Dr. John Doe" />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className={labelCls}>
                <Mail size={16} className="text-blue-600" strokeWidth={2} />
                Email <span className="text-red-500">*</span>
              </label>
              <input name="email" type="email" value={formData.email} onChange={handleChange} className={inputCls("email")} placeholder="manager@clinic.com" />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className={labelCls}>
                <Phone size={16} className="text-blue-600" strokeWidth={2} />
                Phone <span className="text-red-500">*</span>
              </label>
              <input name="phone" value={formData.phone} onChange={handleChange} className={inputCls("phone")} placeholder="+237 677 000 000" />
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
            </div>

            {/* Clinic */}
            <div>
              <label className={labelCls}>
                <Building2 size={16} className="text-blue-600" strokeWidth={2} />
                Assigned Clinic <span className="text-red-500">*</span>
              </label>
              <select name="clinic" value={formData.clinic} onChange={handleChange} className={inputCls("clinic")}>
                <option value="">Select a clinic</option>
                {availableClinics.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.clinic && <p className="text-xs text-red-500 mt-1">{errors.clinic}</p>}
            </div>

            {/* Role */}
            <div>
              <label className={labelCls}>
                <Shield size={16} className="text-blue-600" strokeWidth={2} />
                Role
              </label>
              <select name="role" value={formData.role} onChange={handleChange} className={inputCls("role")}>
                <option value="Manager">Manager</option>
                <option value="Senior Manager">Senior Manager</option>
              </select>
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
              className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-all duration-200 disabled:opacity-60 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Registering...
                </>
              ) : (
                "Register Manager"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
