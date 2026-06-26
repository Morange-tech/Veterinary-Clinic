import { Clock, CalendarClock } from "lucide-react";

export default function BusinessSettingsCard({
  settings,
  onChange,
}) {
  const inputClass =
    "w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200";

  const fields = [
    { icon: Clock, name: "opening_time", label: "Opening Time", type: "time" },
    { icon: Clock, name: "closing_time", label: "Closing Time", type: "time" },
    { icon: CalendarClock, name: "appointment_duration", label: "Appointment Duration", type: "number", placeholder: "Minutes" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
          <CalendarClock size={20} strokeWidth={2} />
        </div>
        <h2 className="text-lg font-semibold text-slate-900">Business Settings</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {fields.map((field) => {
          const Icon = field.icon;
          return (
            <div key={field.name} className="space-y-1">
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
    </div>
  );
}
