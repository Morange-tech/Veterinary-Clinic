import { useState, useEffect, useMemo } from "react";
import ServiceCard from "../../components/services/ServiceCard";
import { getServices } from "../../api/serviceApi";

// 🟢 LE MAPPING DE SECOURS (Associe vos vrais IDs MySQL aux catégories et animaux éligibles)
const serviceDetailsMapping = {
  1: { category: "Vaccination", eligible: "Dogs, Cats, Rabbits", desc: "Routine core vaccines and boosters to protect your pet's immune system." },
  2: { category: "Consultation", eligible: "All Pets", desc: "Full clinical health examination, diagnosis, and expert veterinarian advice." },
  3: { category: "Grooming", eligible: "Dogs, Cats", desc: "Professional bathing, hair clipping, nail trimming, and styling care." },
  4: { category: "Surgery", eligible: "Dogs, Cats, Birds", desc: "Advanced surgical procedures performed under safe general anesthesia." },
  5: { category: "Checkup", eligible: "All Pets", desc: "Preventative health screening, weight monitoring, and parasite control check." },
  6: { category: "Dental Care", eligible: "Dogs, Cats", desc: "Professional dental scaling, polishing, and oral health assessments." }
};

const categoriesList = ["All", "Vaccination", "Surgery", "Dental Care", "Checkup"];

export default function ServicesPage() {
  const [dbServices, setDbServices] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const data = await getServices();
        setDbServices(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  // Enrichir les données brutes MySQL avec le mapping Frontend
  const enrichedServices = useMemo(() => {
    return dbServices.map((service) => {
      const extraInfo = serviceDetailsMapping[service.id] || { category: "Checkup", eligible: "All Pets", desc: service.description };
      return {
        ...service,
        category: extraInfo.category,
        eligibleAnimals: extraInfo.eligible,
        // Utilise la description SQL en priorité, ou celle du mapping
        description: service.description || extraInfo.desc
      };
    });
  }, [dbServices]);

  // 🟢 FILTRAGE DYNAMIQUE : Réagit immédiatement au clic dans le menu de gauche
  const filteredServices = useMemo(() => {
    if (selectedCategory === "All") return enrichedServices;
    return enrichedServices.filter(
      (s) => s.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [enrichedServices, selectedCategory]);

  if (loading) return <div className="p-20 text-center">Loading services...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 bg-emerald-50/20 min-h-screen">
      <div className="grid md:grid-cols-4 gap-8">
        
        {/* BARRE LATÉRALE DE SÉLECTION (GAUCHE) */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs lg:w-72 h-fit">
          <h2 className="font-bold text-xl text-slate-800 mb-5">Select Category</h2>
          <div className="space-y-3">
            {categoriesList.map((cat) => (
              <label 
                key={cat} 
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 cursor-pointer transition"
              >
                <input
                  type="checkbox"
                  checked={selectedCategory === cat}
                  onChange={() => setSelectedCategory(cat)}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
                />
                <span className={`text-sm font-medium ${selectedCategory === cat ? "text-emerald-600 font-bold" : "text-slate-600"}`}>
                  {cat}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* LISTE DES CARTES FILTRÉES (DROITE) */}
        <div className="md:col-span-3 space-y-2">
          {filteredServices.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border text-slate-400 text-sm">
              No services found for this category.
            </div>
          ) : (
            filteredServices.map((service) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
              />
            ))
          )}
        </div>

      </div>
    </div>
  );
}