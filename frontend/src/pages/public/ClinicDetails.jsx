import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { MapPin, Phone } from "lucide-react";

import VetCard from "../../components/vets/VetCard";
import ClinicReviews from "../../components/vets/ClinicReviews";

import { getClinicDetails } from "../../api/vetApi";
import { getClinicReviews } from "../../api/reviewApi";

export default function ClinicDetails() {
  const { id } = useParams();

  const [clinic, setClinic] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadClinic = async () => {
      try {
        const [clinicData, reviewData] = await Promise.all([
          getClinicDetails(id),
          getClinicReviews(id),
        ]);

        setClinic(clinicData);
        setReviews(reviewData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadClinic();
  }, [id]);

  const handleSelectSlot = (vet, slot) => {
    console.log("Selected:", vet.name, slot);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!clinic) {
    return (
      <div className="text-center py-20">
        Clinic not found
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="bg-white rounded-3xl p-8 border mb-8">
          <h1 className="text-4xl font-bold">
            {clinic.name}
          </h1>

          <div className="flex items-center gap-2 mt-4 text-slate-600">
            <MapPin size={18} />
            {clinic.address}
          </div>

          <div className="flex items-center gap-2 mt-3 text-slate-600">
            <Phone size={18} />
            {clinic.phone}
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-6">
          Available Veterinarians
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {clinic.veterinarians?.map((vet) => (
            <VetCard
              key={vet.id}
              vet={vet}
              onSelectSlot={handleSelectSlot}
            />
          ))}
        </div>

        <ClinicReviews reviews={reviews} />

      </div>
    </div>
  );
}