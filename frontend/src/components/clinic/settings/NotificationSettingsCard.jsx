import { Bell, CalendarDays, ShoppingCart, Star, Package } from "lucide-react";

export default function NotificationSettingsCard({
  settings,
  setSettings,
}) {
  const toggle = (field) => {
    setSettings({
      ...settings,
      [field]: !settings[field],
    });
  };

  const items = [
    { key: "notify_appointments", icon: CalendarDays, label: "Appointment Alerts", description: "Get notified about new appointments" },
    { key: "notify_orders", icon: ShoppingCart, label: "Order Alerts", description: "Receive updates for new orders" },
    { key: "notify_reviews", icon: Star, label: "Review Alerts", description: "Be alerted when a customer leaves a review" },
    { key: "notify_low_stock", icon: Package, label: "Low Stock Alerts", description: "Get warned when products are running low" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-lg bg-amber-100 text-amber-600">
          <Bell size={20} strokeWidth={2} />
        </div>
        <h2 className="text-lg font-semibold text-slate-900">Notifications</h2>
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const Icon = item.icon;
          const checked = settings[item.key];
          return (
            <label
              key={item.key}
              className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors duration-200 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${checked ? "bg-emerald-100 text-emerald-600" : "bg-slate-200 text-slate-500"}`}>
                  <Icon size={18} strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                  <p className="text-xs text-slate-500">{item.description}</p>
                </div>
              </div>

              <div className="relative inline-flex flex-shrink-0">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(item.key)}
                  className="peer sr-only"
                />
                <span className="w-11 h-6 bg-slate-300 rounded-full peer-checked:bg-emerald-500 transition-colors duration-200" />
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 peer-checked:translate-x-5" />
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}