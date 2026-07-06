import { useState } from "react";
import { CalendarDays, Building2, PawPrint, Stethoscope, AlertCircle, CheckCircle, Clock3 } from "lucide-react";
import { createAppointment } from "../../api/appointmentApi";
import SuccessAnimation from "../ui/SuccessAnimation";

const servicesList = [
  "Vaccination",
  "Consultation",
  "Grooming",
  "Surgery",
  "Deworming",
  "Dental Care",
];

export default function PetForm({
  selectedDate,
  selectedPeriod,
  selectedCenter,
  selectedPet, // 🟢 Récupération de l'animal pré-sélectionné
  onClose,
}) {
  // Initialisation intelligente : si l'animal existe, on pré-remplit les valeurs
  const [formData, setFormData] = useState({
    petType: selectedPet?.type || "",
    breed: selectedPet?.breed || "",
    age: selectedPet?.age || "",
    weight: selectedPet?.weight || "",
    services: [],
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const services = Array.isArray(formData.services) ? formData.services : [];

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleService = (service) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.services.length === 0) {
      setError("Please select at least one service");
      return;
    }
    if (!selectedCenter?.id) {
      setError("Please select a clinic.");
      return;
    }
    if (!selectedDate) {
      setError("Please select a date.");
      return;
    }
    if (!selectedPeriod) {
      setError("Please select a period.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      // 🟢 PAYLOAD ADAPTÉ : On fusionne les infos et on ajoute pet_id pour l'API Laravel
      const payload = {
        centerId: selectedCenter.id,
        appointmentDate: selectedDate,
        PrefferedPeriod: selectedPeriod,
        pet_id: selectedPet?.id || null, // Permet à Laravel de lier le rendez-vous à l'animal
        petType: formData.petType,
        breed: formData.breed,
        age: formData.age !== "" ? Number(formData.age) : null,
        weight: formData.weight !== "" ? Number(formData.weight) : null,
        services: formData.services,
        notes: formData.notes,
      };

      await createAppointment(payload);
      setSuccess("Appointment created successfully.");
      
      setFormData({ petType: "", breed: "", age: "", weight: "", services: [], notes: "" });
      setTimeout(() => { onClose(); }, 2000);

    } catch (err) {
      setError(err?.response?.data?.message || "Unable to create appointment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* ⚠️ NOTE : Le bandeau vert de résumé a été retiré ici car il fait doublon avec celui déjà présent dans AppointmentModal.jsx */}

      {/* Pet Information */}
      <div>
        <h3 className="font-semibold text-lg mb-4 text-slate-800">Pet Patient Information</h3>
        
        {selectedPet ? (
          /* 🟢 CAS 1 : L'animal est déjà connu (Affichage d'un badge récapitulatif propre) */
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center gap-4">
            <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700">
              <PawPrint size={22} />
            </div>
            <div>
              <p className="font-bold text-lg text-slate-800">{selectedPet.name}</p>
              <p className="text-sm text-slate-500">
                {selectedPet.type} • {selectedPet.breed} • {selectedPet.age} Years • {selectedPet.weight} Kg
              </p>
            </div>
          </div>
        ) : (
          /* 🟢 CAS 2 : Pas d'animal sélectionné (Saisie manuelle classique) */
          <div className="grid md:grid-cols-2 gap-4">
            <select
              required
              value={formData.petType}
              onChange={(e) => handleChange("petType", e.target.value)}
              className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none text-slate-700"
            >
              <option value="">Select Pet Type</option>
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Rabbit">Rabbit</option>
              <option value="Bird">Bird</option>
            </select>

            <input
              required
              type="text"
              placeholder="Breed"
              value={formData.breed}
              onChange={(e) => handleChange("breed", e.target.value)}
              className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none text-slate-700"
            />

            <input
              required
              type="number"
              min="0"
              placeholder="Age"
              value={formData.age}
              onChange={(e) => handleChange("age", e.target.value)}
              className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none text-slate-700"
            />

            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="Weight (kg)"
              value={formData.weight}
              onChange={(e) => handleChange("weight", e.target.value)}
              className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none text-slate-700"
            />
          </div>
        )}
      </div>

      {/* Services */}
      <div>
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-slate-800">
          <Stethoscope size={18} />
          Services Required
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {servicesList.map((service) => {
            const selected = services.includes(service);
            return (
              <button
                type="button"
                key={service}
                onClick={() => toggleService(service)}
                className={`p-4 rounded-2xl border text-center transition cursor-pointer ${
                  selected
                    ? "bg-emerald-600 text-white border-emerald-600 shadow shadow-emerald-100"
                    : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <PawPrint size={18} />
                  <span className="text-sm font-medium">{service}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Notes */}
      <div>
        <h3 className="font-semibold text-lg mb-4 text-slate-800">Additional Notes</h3>
        <textarea
          rows={4}
          placeholder="Tell us about your pet's condition, symptoms or special requests..."
          value={formData.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
          className="w-full border border-slate-200 rounded-2xl p-4 resize-none focus:ring-2 focus:ring-emerald-500 outline-none text-slate-700"
        />
      </div>

      {/* ALERTS */}
      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 text-sm animate-headShake">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex flex-col items-center gap-3 bg-green-50 border border-green-200 text-green-700 rounded-xl p-6 text-sm animate-in fade-in slide-in-from-bottom-2">
          <SuccessAnimation size={56} className="mb-1" />
          <div className="flex items-center gap-2">
            <CheckCircle size={18} className="shrink-0" />
            <span className="font-medium">{success}</span>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 sm:justify-end pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={onClose}
          className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium transition"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-3 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-medium shadow shadow-emerald-100 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {submitting ? "Submitting..." : "Confirm Booking"}
        </button>
      </div>
    </form>
  );
}
