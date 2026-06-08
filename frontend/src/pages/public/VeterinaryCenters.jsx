import { useCallback, useEffect, useState } from "react";
import CenterSearch from "../../components/centers/CenterSearch";
import CentersGrid from "../../components/centers/CenterGrid";
import { getCenters } from "../../api/centerApi";

const VeterinaryCenters = () => {
  const [search, setSearch] = useState("");
  const [centers, setCenters] = useState([]);

  const loadCenters = useCallback( async (query = "") => {
    try {
      const data = await getCenters(query);
      setCenters(data);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
  loadCenters();
}, [loadCenters]);

  const handleSearch = (e) => {
    e.preventDefault();
    loadCenters(search);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-5xl font-bold mb-8">
        Find Veterinary Centers
      </h1>

      <CenterSearch
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
      />

      <CentersGrid centers={centers} />
    </div>
  );
};

export default VeterinaryCenters;