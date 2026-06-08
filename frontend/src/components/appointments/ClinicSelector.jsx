const ClinicSelector = ({
  centers,
  selectedCenter,
  setSelectedCenter,
}) => {
  return (
    <select
      value={selectedCenter || ""}
      onChange={(e) => {
        const center = centers.find(
          (c) => c.id === Number(e.target.value)
        );

        setSelectedCenter(center);
      }}
      className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
    >
      <option value="">Select Veterinary Clinic</option>

      {centers.map((center) => (
        <option key={center.id} value={center.id}>
          {center.name} - {center.address}
        </option>
      ))}
    </select>
  );
};

export default ClinicSelector;