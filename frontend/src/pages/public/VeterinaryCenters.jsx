import { useCallback, useEffect, useState, useMemo } from "react";
import CenterSearch from "../../components/centers/CenterSearch";
import CentersGrid from "../../components/centers/CenterGrid";
import { getCenters } from "../../api/centerApi";

const VeterinaryCenters = () => {
  const [search, setSearch] = useState("");
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(true);

  // Chargement initial unique des cliniques depuis l'API Laravel
  const loadCenters = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getCenters(); // Utilise l'endpoint nettoyé
      
      // Sécurité structurelle contre les crashs
      setCenters(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch veterinary clinics:", error);
      setCenters([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCenters();
  }, [loadCenters]);

  // 🟢 LA CORRECTION DU BUG DE RECHERCHE (Client-Side Instant Search)
  // Recherche simultanée sur le Nom et l'Adresse (Address) présents dans votre JSON
  const filteredCenters = useMemo(() => {
    const query = search.toLowerCase().trim();
    if (!query) return centers;

    return centers.filter((center) => {
      return (
        center.name?.toLowerCase().includes(query) ||
        center.address?.toLowerCase().includes(query)
      );
    });
  }, [centers, search]);

  // Empêche le rechargement de la page HTML lors du clic sur le bouton Search
  const handleSearch = (e) => {
    e.preventDefault();
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-5xl font-bold text-slate-800 mb-8">
        Find Veterinary Centers
      </h1>

      <CenterSearch
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
      />

      {/* 🟢 Injecte la liste filtrée dynamiquement sans forcer un appel réseau */}
      <CentersGrid centers={filteredCenters} />
    </div>
  );
};

export default VeterinaryCenters;