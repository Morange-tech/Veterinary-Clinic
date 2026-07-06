import { useState, useEffect } from "react";
import { Building2, CalendarDays } from "lucide-react";
import { useSearchParams, useLocation } from "react-router-dom";
import { Skeleton, SkeletonCard } from "../../components/ui/Skeleton";
import ClinicSelector from "../../components/appointments/ClinicSelector";
import AppointmentDatePicker from "../../components/appointments/AppointmentDatePicker";
import TimePeriodPicker from "../../components/appointments/TimePeriodPicker";
import AppointmentModal from "../../components/appointments/AppointmentModal";

import { getCenters } from "../../api/centerApi";
import { getAvailability } from "../../api/appointmentApi";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import PageMeta from "../../components/seo/PageMeta";

const BookAppointment = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const centerId = searchParams.get("center_id");

  const [centers, setCenters] = useState([]);
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [availability, setAvailability] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [error, setError] = useState("");

  // État initialisé avec l'animal provenant de la page PetDetails
  const [selectedPet, setSelectedPet] = useState(
    location.state?.preSelectedPet ?? null
  );

  /* Load Clinics */
  useEffect(() => {
    loadCenters();
  }, []);

  const loadCenters = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getCenters();
      const centersData = Array.isArray(data) ? data : [];
      setCenters(centersData);

      if (centerId) {
        const clinic = centersData.find((c) => c.id === Number(centerId));
        if (clinic) {
          setSelectedCenter(clinic);
        }
      }
    } catch (err) {
      console.error(err);
      setError("Unable to load veterinary clinics.");
      setCenters([]);
    } finally {
      setLoading(false);
    }
  };

  /* Load Availability */
  useEffect(() => {
    if (!selectedCenter) {
      setAvailability([]);
      return;
    }

    const loadAvailability = async () => {
      try {
        setAvailabilityLoading(true);
        const data = await getAvailability(selectedCenter.id);
        setAvailability(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setAvailability([]);
      } finally {
        setAvailabilityLoading(false);
      }
    };
    loadAvailability();
  }, [selectedCenter]);

  /* Open Modal After Date + Time Selected */
  useEffect(() => {
    if (selectedDate && selectedPeriod) {
      setShowModal(true);
    }
  }, [selectedDate, selectedPeriod]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-white">
      <PageMeta title="Book Appointment" description="Book a veterinary appointment for your pet." />
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <Breadcrumbs
          items={[
            { label: "Appointments", href: "/appointments" },
            { label: "Book" },
          ]}
        />
        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
            Book Appointment
          </h1>
          <p className="text-gray-500 mt-3 max-w-2xl">
            Schedule a visit for your pet in just a few simple steps.
          </p>
        </div>

        {/* AFFICHAGE DE L'ANIMAL AUTO-SÉLECTIONNÉ */}
        {selectedPet && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3 animate-fadeIn">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm">
              ✓
            </div>
            <div>
              <p className="text-xs text-emerald-700 font-medium">
                Booking appointment for:
              </p>
              <p className="font-bold text-slate-800">
                {selectedPet.name}{" "}
                <span className="text-xs font-normal text-slate-500">
                  ({selectedPet.type} • {selectedPet.breed})
                </span>
              </p>
            </div>
          </div>
        )}

        {/* MAIN CARD */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-6 md:p-10">
            
            {/* STEP 1 */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
                <Building2 size={22} />
              </div>
              <div>
                <h2 className="font-bold text-xl">Choose a Clinic</h2>
                <p className="text-gray-500 text-sm">
                  Select your preferred veterinary center.
                </p>
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-600 rounded-2xl p-4">
                {error}
              </div>
            )}

            {/* LOADING */}
            {loading ? (
              <div className="grid md:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((item) => (
                  <SkeletonCard key={item} lines={2} />
                ))}
              </div>
            ) : (
              <ClinicSelector
                centers={centers}
                selectedCenter={selectedCenter}
                setSelectedCenter={setSelectedCenter}
              />
            )}

            {/* STEP 2 */}
            {selectedCenter && (
              <div className="mt-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
                    <CalendarDays size={22} />
                  </div>
                  <div>
                    <h2 className="font-bold text-xl">
                      Select Appointment Date
                    </h2>
                    <p className="text-gray-500 text-sm">
                      Available slots for {selectedCenter.name}
                    </p>
                  </div>
                </div>

                {availabilityLoading ? (
                  <div className="flex justify-center py-20">
                    <Skeleton className="w-12 h-12 rounded-full" />
                  </div>
                ) : (
                  <AppointmentDatePicker
                    availability={availability}
                    selectedDate={selectedDate}
                    setSelectedDate={setSelectedDate}
                  />
                )}
              </div>
            )}

            {/* STEP 3 */}
            {selectedDate && (
              <TimePeriodPicker
                selectedPeriod={selectedPeriod}
                setSelectedPeriod={setSelectedPeriod}
              />
            )}
          </div>
        </div>
      </div>

      {/* MODAL TRANSMETTANT AUSSI L'ANIMAL SÉLECTIONNÉ */}
      <AppointmentModal
        open={showModal}
        onClose={() => setShowModal(false)}
        selectedDate={selectedDate}
        selectedPeriod={selectedPeriod}
        selectedCenter={selectedCenter}
        selectedPet={selectedPet} // 🟢 Injecté pour la sauvegarde finale
      />
    </div>
  );
};

export default BookAppointment;
