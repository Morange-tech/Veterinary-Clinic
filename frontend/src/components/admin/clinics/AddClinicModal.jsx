import { useState } from "react";
import { X, Building2, MapPin, User, Phone, Mail, Clock, FileText } from "lucide-react";

const EMPTY_FORM = {
  name: "",
  address: "",
  city: "",
  manager: "",
  contact: "",
  email: "",
  description: "",
  opening_time: "08:00",
  closing_time: "18:00",
  appointment_duration: 30,
};

const required = ["name", "address", "city", "manager", "contact", "email", "opening_time", "closing_time"];

export default function AddClinicModal({ isOpen, onClose, onAdd }) {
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
    if (formData.contact && !/^[+\d\s()-]{7,20}$/.test(formData.contact)) {
      newErrors.contact = "Enter a valid phone number";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "appointment_duration" ? Number(value) : value,
    }));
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
      await onAdd(formData);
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

      <div className="relative w-full max-w-2xl max-h-[92vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-100">
        {/* Loading Overlay */}
        {isSubmitting && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm rounded-2xl">
            <div className="w-10 h-10 border-4 border-slate-200 border-t-teal-600 rounded-full animate-spin mb-4" />
            <p className="text-sm font-semibold text-slate-700">Registering clinic...</p>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center shadow-sm">
              <Building2 className="text-white w-5 h-5" strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">Add New Clinic</h2>
              <p className="text-xs text-slate-500">Fill in the details to register a new veterinary clinic</p>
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
            {/* Clinic Name */}
            <div className="sm:col-span-2">
              <label className={labelCls}>
                <Building2 size={16} className="text-teal-600" strokeWidth={2} />
                Clinic Name <span className="text-red-500">*</span>
              </label>
              <input name="name" value={formData.name} onChange={handleChange} className={inputCls("name")} placeholder="e.g. VetCare Douala" />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>

            {/* Address */}
            <div className="sm:col-span-2">
              <label className={labelCls}>
                <MapPin size={16} className="text-teal-600" strokeWidth={2} />
                Address <span className="text-red-500">*</span>
              </label>
              <input name="address" value={formData.address} onChange={handleChange} className={inputCls("address")} placeholder="Street address" />
              {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
            </div>

            {/* City */}
            <div>
              <label className={labelCls}>
                <MapPin size={16} className="text-teal-600" strokeWidth={2} />
                City <span className="text-red-500">*</span>
              </label>
              <input name="city" value={formData.city} onChange={handleChange} className={inputCls("city")} placeholder="e.g. Douala" />
              {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
            </div>

            {/* Manager */}
            <div>
              <label className={labelCls}>
                <User size={16} className="text-teal-600" strokeWidth={2} />
                Manager <span className="text-red-500">*</span>
              </label>
              <input name="manager" value={formData.manager} onChange={handleChange} className={inputCls("manager")} placeholder="Manager full name" />
              {errors.manager && <p className="text-xs text-red-500 mt-1">{errors.manager}</p>}
            </div>

            {/* Contact */}
            <div>
              <label className={labelCls}>
                <Phone size={16} className="text-teal-600" strokeWidth={2} />
                Contact <span className="text-red-500">*</span>
              </label>
              <input name="contact" value={formData.contact} onChange={handleChange} className={inputCls("contact")} placeholder="+237 677 000 000" />
              {errors.contact && <p className="text-xs text-red-500 mt-1">{errors.contact}</p>}
            </div>

            {/* Email */}
            <div>
              <label className={labelCls}>
                <Mail size={16} className="text-teal-600" strokeWidth={2} />
                Email <span className="text-red-500">*</span>
              </label>
              <input name="email" type="email" value={formData.email} onChange={handleChange} className={inputCls("email")} placeholder="clinic@email.com" />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>

            {/* Opening Time */}
            <div>
              <label className={labelCls}>
                <Clock size={16} className="text-teal-600" strokeWidth={2} />
                Opening Time <span className="text-red-500">*</span>
              </label>
              <input name="opening_time" type="time" value={formData.opening_time} onChange={handleChange} className={inputCls("opening_time")} />
              {errors.opening_time && <p className="text-xs text-red-500 mt-1">{errors.opening_time}</p>}
            </div>

            {/* Closing Time */}
            <div>
              <label className={labelCls}>
                <Clock size={16} className="text-teal-600" strokeWidth={2} />
                Closing Time <span className="text-red-500">*</span>
              </label>
              <input name="closing_time" type="time" value={formData.closing_time} onChange={handleChange} className={inputCls("closing_time")} />
              {errors.closing_time && <p className="text-xs text-red-500 mt-1">{errors.closing_time}</p>}
            </div>

            {/* Appointment Duration */}
            <div>
              <label className={labelCls}>
                <Clock size={16} className="text-teal-600" strokeWidth={2} />
                Appointment Duration (min)
              </label>
              <input name="appointment_duration" type="number" min={15} step={5} value={formData.appointment_duration} onChange={handleChange} className={inputCls("appointment_duration")} />
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className={labelCls}>
                <FileText size={16} className="text-teal-600" strokeWidth={2} />
                Description
              </label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className={`${inputCls("description")} resize-none`} placeholder="Brief description of the clinic" />
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-6 mt-2 border-t border-slate-100">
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
              className="px-6 py-2.5 rounded-xl bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 transition-all duration-200 disabled:opacity-60 outline-none focus-visible:ring-2 focus-visible:ring-teal-500 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Registering...
                </>
              ) : (
                "Register Clinic"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
