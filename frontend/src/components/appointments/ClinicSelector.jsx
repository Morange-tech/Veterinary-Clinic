const ClinicSelector = ({
  centers,
  selectedCenter,
  setSelectedCenter,
}) => {
  return (
    <select
      // Piège corrigé : la balise <select> doit recevoir l'identifiant (ID) unique, pas l'objet complet
      value={selectedCenter?.id || ""}
      onChange={(e) => {
        const center = centers.find(
          (c) => c.id === Number(e.target.value)
        );

        setSelectedCenter(center || null);
      }}
      className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
    >
      {/* 🟢 Le texte change dynamiquement si une clinique est sélectionnée via la navigation */}
      <option value="">
        {selectedCenter ? selectedCenter.name : "Select Veterinary Clinic"}
      </option>

      {Array.isArray(centers) &&
        centers.map((center) => (
          <option key={center.id} value={center.id}>
            {center.name} - {center.address}
          </option>
        ))}
    </select>
  );
};

export default ClinicSelector;