import { useEffect, useState } from "react";
import { X, Building2, MapPin, User, Phone, Mail, Clock, FileText } from "lucide-react";

export default function ClinicEditModal({ clinic, isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    manager: "",
    contact: "",
    email: "",
    description: "",
    opening_time: "",
    closing_time: "",
    appointment_duration: 30,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (clinic) {
      setFormData({
        name: clinic.name || "",
        address: clinic.address || "",
        city: clinic.city || "",
        manager: clinic.manager || "",
        contact: clinic.contact || "",
        email: clinic.email || "",
        description: clinic.description || "",
        opening_time: clinic.opening_time || "",
        closing_time: clinic.closing_time || "",
        appointment_duration: clinic.appointment_duration || 30,
      });
    }
  }, [clinic]);

  if (!isOpen || !clinic) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "appointment_duration" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSave(clinic.id, formData);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all duration-200";

  const labelClasses = "flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl border border-slate-100">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center">
              <Building2 className="text-white w-5 h-5" strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">Edit Clinic</h2>
              <p className="text-xs text-slate-500">Update clinic information and settings</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl hover:bg-slate-100 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <X size={20} className="text-slate-500" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className={labelClasses}>
                <Building2 size={16} className="text-teal-600" strokeWidth={2} />
                Clinic Name
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={inputClasses}
                placeholder="Enter clinic name"
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClasses}>
                <MapPin size={16} className="text-teal-600" strokeWidth={2} />
                Address
              </label>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className={inputClasses}
                placeholder="Enter clinic address"
              />
            </div>

            <div>
              <label className={labelClasses}>
                <MapPin size={16} className="text-teal-600" strokeWidth={2} />
                City
              </label>
              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className={inputClasses}
                placeholder="Enter city"
              />
            </div>

            <div>
              <label className={labelClasses}>
                <User size={16} className="text-teal-600" strokeWidth={2} />
                Manager
              </label>
              <input
                name="manager"
                value={formData.manager}
                onChange={handleChange}
                required
                className={inputClasses}
                placeholder="Enter manager name"
              />
            </div>

            <div>
              <label className={labelClasses}>
                <Phone size={16} className="text-teal-600" strokeWidth={2} />
                Contact
              </label>
              <input
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                required
                className={inputClasses}
                placeholder="Enter phone number"
              />
            </div>

            <div>
              <label className={labelClasses}>
                <Mail size={16} className="text-teal-600" strokeWidth={2} />
                Email
              </label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={inputClasses}
                placeholder="Enter clinic email"
              />
            </div>

            <div>
              <label className={labelClasses}>
                <Clock size={16} className="text-teal-600" strokeWidth={2} />
                Opening Time
              </label>
              <input
                name="opening_time"
                type="time"
                value={formData.opening_time}
                onChange={handleChange}
                required
                className={inputClasses}
              />
            </div>

            <div>
              <label className={labelClasses}>
                <Clock size={16} className="text-teal-600" strokeWidth={2} />
                Closing Time
              </label>
              <input
                name="closing_time"
                type="time"
                value={formData.closing_time}
                onChange={handleChange}
                required
                className={inputClasses}
              />
            </div>

            <div>
              <label className={labelClasses}>
                <Clock size={16} className="text-teal-600" strokeWidth={2} />
                Appointment Duration (min)
              </label>
              <input
                name="appointment_duration"
                type="number"
                min={15}
                step={5}
                value={formData.appointment_duration}
                onChange={handleChange}
                required
                className={inputClasses}
              />
            </div>
          </div>

          <div>
            <label className={labelClasses}>
              <FileText size={16} className="text-teal-600" strokeWidth={2} />
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className={`${inputClasses} resize-none`}
              placeholder="Enter a short description of the clinic"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl bg-teal-600 text-white font-medium text-sm hover:bg-teal-700 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {isSubmitting ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
