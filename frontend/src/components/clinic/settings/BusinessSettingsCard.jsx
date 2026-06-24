export default function BusinessSettingsCard({
  settings,
  onChange,
}) {
  return (
    <div className="bg-white rounded-3xl border p-6">
      <h2 className="text-2xl font-bold mb-6">
        Business Settings
      </h2>

      <div className="grid md:grid-cols-3 gap-4">

        <input
          type="time"
          name="opening_time"
          value={settings.opening_time}
          onChange={onChange}
          className="border rounded-xl p-3"
        />

        <input
          type="time"
          name="closing_time"
          value={settings.closing_time}
          onChange={onChange}
          className="border rounded-xl p-3"
        />

        <input
          type="number"
          name="appointment_duration"
          value={settings.appointment_duration}
          onChange={onChange}
          placeholder="Minutes"
          className="border rounded-xl p-3"
        />

      </div>
    </div>
  );
}
