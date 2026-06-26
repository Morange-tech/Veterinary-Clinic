import { Building2, Phone, Mail, MapPin, Image, FileText } from "lucide-react";

export default function ClinicSettingsCard({
  settings,
  onChange,
}) {
  const inputClass =
    "w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200";

  const fields = [
    { icon: Building2, name: "name", label: "Clinic Name", type: "text", placeholder: "Clinic Name", grid: "md:col-span-1" },
    { icon: Phone, name: "phone", label: "Phone", type: "text", placeholder: "Phone", grid: "md:col-span-1" },
    { icon: Mail, name: "email", label: "Email", type: "email", placeholder: "Email", grid: "md:col-span-1" },
    { icon: MapPin, name: "city", label: "City", type: "text", placeholder: "City", grid: "md:col-span-1" },
    { icon: MapPin, name: "address", label: "Address", type: "text", placeholder: "Address", grid: "md:col-span-2" },
    { icon: Image, name: "logo_url", label: "Logo URL", type: "text", placeholder: "Logo URL", grid: "md:col-span-2" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
          <Building2 size={20} strokeWidth={2} />
        </div>
        <h2 className="text-lg font-semibold text-slate-900">Clinic Information</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {fields.map((field) => {
          const Icon = field.icon;
          return (
            <div key={field.name} className={`space-y-1 ${field.grid}`}>
              <label className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                <Icon size={14} className="text-slate-400" strokeWidth={2} />
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={settings[field.name] || ""}
                onChange={onChange}
                placeholder={field.placeholder}
                className={inputClass}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-1">
        <label className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
          <FileText size={14} className="text-slate-400" strokeWidth={2} />
          Description
        </label>
        <textarea
          rows="4"
          name="description"
          value={settings.description || ""}
          onChange={onChange}
          placeholder="Description"
          className={inputClass}
        />
      </div>
    </div>
  );
}