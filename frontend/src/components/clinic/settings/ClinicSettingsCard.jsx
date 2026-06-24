export default function ClinicSettingsCard({
  settings,
  onChange,
}) {
  return (
    <div className="bg-white rounded-3xl border p-6">
      <h2 className="text-2xl font-bold mb-6">
        Clinic Information
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <input
          name="name"
          value={settings.name}
          onChange={onChange}
          placeholder="Clinic Name"
          className="border rounded-xl p-3"
        />

        <input
          name="phone"
          value={settings.phone}
          onChange={onChange}
          placeholder="Phone"
          className="border rounded-xl p-3"
        />

        <input
          name="email"
          value={settings.email}
          onChange={onChange}
          placeholder="Email"
          className="border rounded-xl p-3"
        />

        <input
          name="city"
          value={settings.city}
          onChange={onChange}
          placeholder="City"
          className="border rounded-xl p-3"
        />

      </div>

      <input
        name="address"
        value={settings.address}
        onChange={onChange}
        placeholder="Address"
        className="border rounded-xl p-3 w-full mt-4"
      />

      <input
        name="logo_url"
        value={settings.logo_url}
        onChange={onChange}
        placeholder="Logo URL"
        className="border rounded-xl p-3 w-full mt-4"
      />

      <textarea
        rows="4"
        name="description"
        value={settings.description}
        onChange={onChange}
        placeholder="Description"
        className="border rounded-xl p-3 w-full mt-4"
      />
    </div>
  );
}