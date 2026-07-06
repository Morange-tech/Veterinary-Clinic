import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Edit, 
  CalendarPlus, 
  PawPrint, 
  Heart, 
  Weight, 
  Calendar, 
  FileText, 
  Trash2,
  Clock
} from "lucide-react";
import { getPetById, deletePet } from "../../api/petApi";
import { getAppointments } from "../../api/appointmentApi";
import { useToast } from "../../components/ui/ToastProvider";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { SkeletonDetails } from "../../components/ui/Skeleton";

export default function PetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  const [pet, setPet] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");
        
        // 1. Récupération des détails du profil de l'animal
        const petData = await getPetById(id);
        setPet(petData);

        // 2. FETCH APPOINTMENTS : Récupération et filtrage STRICT par identifiant unique
        const allAppointments = await getAppointments();
        const cleanAppointments = Array.isArray(allAppointments) ? allAppointments : [];
        
        // 🟢 UX RECOMMENDATION ROBUSTE : Le filtrage se fait uniquement par clé étrangère d'identification
        const petAppointments = cleanAppointments.filter(
          (appt) => String(appt.pet_id || appt.petId) === String(id)
        );
        setAppointments(petAppointments);

      } catch (err) {
        console.error(err);
        setError("Unable to load pet information.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const handleDelete = () => setShowDeleteDialog(true);

  const confirmDelete = async () => {
    setShowDeleteDialog(false);
    try {
      await deletePet(id);
      addToast("Pet deleted successfully.", "success");
      navigate("/pets");
    } catch {
      addToast("Unable to delete pet. Please try again.", "error");
    }
  };

  if (loading) {
    return <SkeletonDetails />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex justify-center items-center">
        <div className="bg-red-50 text-red-600 p-6 rounded-2xl shadow-xs">{error}</div>
      </div>
    );
  }

  if (!pet) return null;

  const statBox = (icon, title, value) => (
    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 transition-all hover:bg-slate-100/50">
      <div className="flex items-center gap-2 text-slate-500 mb-2">
        {icon}
        <span className="text-xs font-medium uppercase tracking-wider">{title}</span>
      </div>
      <p className="font-semibold text-slate-800">{value}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:py-8">
      <div className="max-w-7xl mx-auto">
        
        {/* NAVIGATION BAR WITH MICRO-INTERACTIONS */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <Link 
            to="/pets" 
            className="group inline-flex items-center gap-2.5 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-200/60 shadow-xs hover:shadow-md transition-all duration-300"
          >
            <ArrowLeft 
              size={16} 
              className="transform group-hover:-translate-x-1 transition-transform duration-300 ease-out" 
            />
            <span>Back to Inventory</span>
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="hover:text-slate-600 transition-colors cursor-pointer" onClick={() => navigate("/dashboard")}>Dashboard</span>
            <span>/</span>
            <span className="hover:text-slate-600 transition-colors cursor-pointer" onClick={() => navigate("/pets")}>My Pets</span>
            <span>/</span>
            <span className="text-emerald-600 font-semibold">{pet.name}</span>
          </div>
        </div>

        {/* PET GENERAL DETAILS PROFILE */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden mb-8">
          <div className="grid lg:grid-cols-3">
            
            <div className="h-80 lg:h-full min-h-[320px] bg-slate-100">
              <img 
                src={pet.imageUrl || pet.image || "/images/pet-placeholder.jpg"} 
                alt={pet.name} 
                className="w-full h-full object-cover" 
              />
            </div>

            <div className="lg:col-span-2 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5 border-b border-slate-100 pb-6">
                  <div>
                    <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">{pet.name}</h1>
                    <p className="text-slate-500 mt-2 font-medium">{pet.type} • {pet.breed}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    <Link 
                      to={`/pets/edit/${pet.id}`} 
                      className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl border border-slate-200 font-medium transition-all text-sm"
                    >
                      <Edit size={16} />
                      Edit
                    </Link>
                    
                    <button 
                      onClick={handleDelete} 
                      className="inline-flex items-center gap-2 bg-white hover:bg-rose-50 text-rose-600 px-4 py-2.5 rounded-xl border border-rose-100 font-medium transition-all text-sm"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                    
                    <Link 
                      to="/appointments/book" 
                      state={{ preSelectedPet: pet }} 
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow shadow-emerald-100 text-sm"
                    >
                      <CalendarPlus size={16} />
                      Book Visit
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
                  {statBox(<PawPrint size={16} className="text-emerald-500" />, "Specie", pet.type)}
                  {statBox(<Heart size={16} className="text-rose-500" />, "Gender", pet.gender || "Unknown")}
                  {statBox(<Calendar size={16} className="text-amber-500" />, "Age", `${pet.age || 0} Years`)}
                  {statBox(<Weight size={16} className="text-cyan-500" />, "Weight", `${pet.weight || 0} Kg`)}
                </div>
              </div>

              <div className="mt-8">
                <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800 mb-3">
                  <FileText size={18} className="text-slate-400" />
                  Clinical Notes
                </h2>
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                  <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                    {pet.notes || "No standard medical history recorded for this patient."}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* SECURE HISTORICAL TRACKER TABLE */}        {/* SECURE HISTORICAL TRACKER TABLE */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-2.5">
            <Clock size={18} className="text-slate-400" />
            <h2 className="text-xl font-bold text-slate-800">
              Medical Examination History
            </h2>
          </div>

          {appointments.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-sm font-medium">
              No historical treatment files found for {pet.name}.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50/70">
                  <tr className="text-slate-400 text-xs font-semibold uppercase tracking-wider border-b border-slate-100">
                    <th className="p-4">Date</th>
                    <th className="p-4">Services Rendered</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                
                <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
                  {appointments.map((a) => (
                    <tr key={a.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="p-4 font-medium text-slate-700">
                        {a.appointmentDate || a.date}
                      </td>
                      
                      <td className="p-4 font-normal">
                        {Array.isArray(a.services) 
                          ? a.services.join(", ") 
                          : a.service || "General Care"}
                      </td>
                      
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide
                          ${a.status === "Approved" ? "bg-green-50 text-green-700" : ""}
                          ${a.status === "Pending" ? "bg-amber-50 text-amber-700" : ""}
                          ${a.status === "Cancelled" ? "bg-red-50 text-red-700" : ""}
                        `}>
                          {a.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>

      <ConfirmDialog
        open={showDeleteDialog}
        title="Delete this pet?"
        message={`Are you sure you want to remove ${pet?.name || "this pet"}? This action cannot be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </div>
  );
}
