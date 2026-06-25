import { useEffect, useState } from "react";
import { Phone, MapPin, X, AlertTriangle, Activity } from "lucide-react";
import { getCenters } from "../../api/centerApi";

const EmergencyModal = () => {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEmergencyCenters = async () => {
      try {
        setLoading(true);
        const data = await getCenters();
        // Sécurité absolue data.data contre les crashs React
        setClinics(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load emergency clinics:", error);
        setClinics([]);
      } finally {
        setLoading(false);
      }
    };

    loadEmergencyCenters();
  }, []);

  const closeModal = () => {
    const modal = document.getElementById("emergencyModal");
    if (modal) modal.close();
  };

  return (
    <dialog
      id="emergencyModal"
      className="
        fixed
        inset-0
        m-auto
        z-50
        w-full
        max-w-xl
        rounded-3xl
        p-0
        border
        border-rose-100
        shadow-2xl
        overflow-hidden
        backdrop:bg-slate-900/60
        backdrop:backdrop-blur-sm
        animate-in
        fade-in
        zoom-in-95
        duration-200
      "
    >
      <div className="bg-white flex flex-col max-h-[85vh]">
        
        {/* HEADER D'URGENCE PROFESSIONNEL */}
        <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white px-6 py-5 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-xl animate-pulse">
              <AlertTriangle size={22} className="text-white" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold tracking-tight">24/7 Emergency Clinics</h3>
              <p className="text-xs text-rose-100 font-medium mt-0.5">Immediate veterinary medical assistance</p>
            </div>
          </div>

          <button
            onClick={closeModal}
            className="p-2 rounded-xl hover:bg-white/30 transition-colors duration-200 outline-none focus:ring-2 focus:ring-white/20"
          >
            <X size={20} />
          </button>
        </div>

        {/* CONTAINER DU CONTENU DÉFILABLE */}
        <div className="p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          
          {loading ? (
            /* Squelettes de chargement pendant l'appel API */
            [1, 2].map((i) => (
              <div key={i} className="h-28 bg-white border border-slate-100 rounded-2xl animate-pulse" />
            ))
          ) : clinics.length === 0 ? (
            /* Message de secours si aucune clinique n'est renvoyée */
            <div className="text-center py-8 bg-white rounded-2xl border border-slate-100 p-6">
              <Activity className="mx-auto text-slate-300 mb-3" size={40} />
              <p className="text-sm font-semibold text-slate-700">No clinics available at this moment.</p>
              <p className="text-xs text-slate-400 mt-1">Please call our main support line for orientation.</p>
            </div>
          ) : (
            /* Rendu des vraies cliniques issues de Laravel */
            clinics.map((clinic, index) => (
              <div
                key={`emergency-center-${clinic.id || index}`}
                className="bg-white border border-slate-100 hover:border-rose-200 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-200 group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg group-hover:text-red-600 transition-colors duration-150">
                      {clinic.name}
                    </h4>
                    
                    <div className="flex items-center gap-2.5 text-slate-500 text-sm mt-3 font-medium">
                      <MapPin size={16} className="text-slate-400 shrink-0" />
                      <span>{clinic.address || "Address not specified"}</span>
                    </div>
                  </div>

                  {/* Bouton d'appel UX direct */}
                  {clinic.phone && (
                    <a
                      href={`tel:${clinic.phone}`}
                      className="inline-flex items-center justify-center bg-rose-50 hover:bg-red-600 text-red-600 hover:text-white p-3 rounded-xl transition-all duration-200 shadow-xs shrink-0"
                    >
                      <Phone size={18} />
                    </a>
                  )}
                </div>

                {clinic.phone && (
                  <div className="mt-4 pt-3 border-t border-slate-50 flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-medium">Emergency Line:</span>
                    <a href={`tel:${clinic.phone}`} className="font-bold text-slate-700 hover:underline">
                      {clinic.phone}
                    </a>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* FOOTER DE CONSEIL UX */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex items-center justify-center">
          <p className="text-[11px] text-center text-slate-400 font-medium max-w-sm leading-relaxed">
            Please call the clinic before driving to the center to ensure a specialized trauma veterinarian is ready to receive your animal.
          </p>
        </div>

      </div>
    </dialog>
  );
};

export default EmergencyModal;
