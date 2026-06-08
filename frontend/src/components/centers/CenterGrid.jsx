import CenterCard from "./CenterCard";

const CentersGrid = ({ centers }) => {
  if (!centers.length) {
    return (
      <div className="bg-white rounded-xl p-8 text-center shadow">
        No veterinary centers found.
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {centers.map((center) => (
        <CenterCard
          key={center.id}
          center={center}
        />
      ))}
    </div>
  );
};

export default CentersGrid;