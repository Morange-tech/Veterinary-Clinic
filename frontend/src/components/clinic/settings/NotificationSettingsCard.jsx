export default function NotificationSettingsCard({
  settings,
  setSettings,
}) {

  const toggle = (field) => {
    setSettings({
      ...settings,
      [field]:
        !settings[field],
    });
  };

  return (
    <div className="bg-white rounded-3xl border p-6">
      <h2 className="text-2xl font-bold mb-6">
        Notifications
      </h2>

      <div className="space-y-4">

        <label className="flex justify-between items-center">
          <span>
            Appointment Alerts
          </span>

          <input
            type="checkbox"
            checked={
              settings.notify_appointments
            }
            onChange={() =>
              toggle(
                "notify_appointments"
              )
            }
          />
        </label>

        <label className="flex justify-between items-center">
          <span>
            Order Alerts
          </span>

          <input
            type="checkbox"
            checked={
              settings.notify_orders
            }
            onChange={() =>
              toggle(
                "notify_orders"
              )
            }
          />
        </label>

        <label className="flex justify-between items-center">
          <span>
            Review Alerts
          </span>

          <input
            type="checkbox"
            checked={
              settings.notify_reviews
            }
            onChange={() =>
              toggle(
                "notify_reviews"
              )
            }
          />
        </label>

        <label className="flex justify-between items-center">
          <span>
            Low Stock Alerts
          </span>

          <input
            type="checkbox"
            checked={
              settings.notify_low_stock
            }
            onChange={() =>
              toggle(
                "notify_low_stock"
              )
            }
          />
        </label>

      </div>
    </div>
  );
}