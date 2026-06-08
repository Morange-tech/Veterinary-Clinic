import { X, CalendarDays, Building2 } from "lucide-react";
import PetForm from "./PetForm";

const AppointmentModal = ({
  open,
  onClose,
  selectedDate,
  selectedPeriod,
  selectedCenter,
}) => {
  if (!open) return null;

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/50 backdrop-blur-sm
        p-3 md:p-6
      "
    >
      <div
        className="
          bg-white
          w-full
          max-w-2xl
          rounded-3xl
          shadow-2xl
          overflow-hidden
          animate-in fade-in zoom-in duration-200
          max-h-[95vh]
          overflow-y-auto
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-800">
              Book Appointment
            </h2>

            <p className="text-sm text-slate-500">
              Complete your pet information
            </p>
          </div>

          <button
            onClick={onClose}
            className="
              p-2 rounded-xl
              hover:bg-slate-100
              transition
            "
          >
            <X size={22} />
          </button>
        </div>

        {/* Appointment Summary */}
        <div className="px-6 pt-5">
          <div
            className="
              bg-emerald-50
              border border-emerald-100
              rounded-2xl
              p-4
              mb-6
            "
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <CalendarDays
                  className="text-emerald-600"
                  size={20}
                />

                <div>
                  <p className="text-xs text-slate-500">
                    Appointment Date
                  </p>

                  <p className="font-semibold text-slate-800">
                    {selectedDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Building2
                  className="text-emerald-600"
                  size={20}
                />

                <div>
                  <p className="text-xs text-slate-500">
                    Veterinary Clinic
                  </p>

                  <p className="font-semibold text-slate-800">
                    {selectedCenter?.name || "Selected Clinic"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <PetForm
            selectedDate={selectedDate}
            selectedCenter={selectedCenter}
            selectedPeriod={selectedPeriod}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
};

export default AppointmentModal;