import { useState } from "react";
import { Plus, Minus, PawPrint, FileText } from "lucide-react";

const ServiceCard = ({ service }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xs hover:shadow-md transition-all duration-300 p-5">
      
      {/* HEADER DE COMMANDE PRINCIPAL */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-left focus:outline-none group"
      >
        <div>
          <h3 className="font-bold text-xl text-slate-800 group-hover:text-emerald-600 transition-colors">
            {service?.name || "Treatment Procedure"}
          </h3>
        </div>

        <div className="bg-slate-50 p-2 rounded-xl text-emerald-500 group-hover:bg-emerald-50 transition-colors shrink-0 ml-4">
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>

      {/* ZONE DÉROULANTE NETTOYÉE ET OPTIMISÉE POUR L'AFFICHAGE */}
      {open && (
        <div className="mt-5 border-t border-slate-100 pt-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          
          {/* Description Technique de l'intervention */}
          <div className="flex gap-3 items-start">
            <FileText size={16} className="text-slate-400 mt-0.5 shrink-0" />
            <p className="text-slate-600 text-sm leading-relaxed">
              {service?.description || "No baseline operating description filed for this care unit."}
            </p>
          </div>

          {/* Animaux éligibles pour cette catégorie */}
          <div className="flex items-center gap-3 bg-emerald-50/60 border border-emerald-100/50 p-3.5 rounded-2xl text-xs font-semibold text-emerald-800">
            <PawPrint size={16} className="text-emerald-500 shrink-0" />
            <p>
              Eligible Patients:{" "}
              <span className="text-slate-800 font-bold bg-white px-2.5 py-1 rounded-lg border border-slate-100 ml-1">
                {service?.eligibleAnimals || "All Domestic Animals"}
              </span>
            </p>
          </div>

        </div>
      )}

    </div>
  );
};

export default ServiceCard;
