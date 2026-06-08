import { useState } from "react";
import { CalendarDays, Building2, PawPrint, Stethoscope, AlertCircle, CheckCircle, Clock3 } from "lucide-react";

import { createAppointment } from "../../api/appointmentApi";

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
  onClose,
}) {
  const [formData, setFormData] = useState({
    petType: "",
    breed: "",
    age: "",
    weight: "",
    services: [],
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error , setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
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
    alert("Please select at least one service");
    return;
  }

  try {
    setSubmitting(true);
    setError("");
    setSuccess("");

    const payload = {
      centerId: selectedCenter?.id,
      appointmentDate: selectedDate,
      PrefferedPeriod: selectedPeriod,
      petType: formData.petType,
      breed: formData.breed,
      age: Number(formData.age),
      weight: Number(formData.weight),
      services: formData.services,
      notes: formData.notes,
    };

    console.log("Appointment Payload:", payload);

    await createAppointment(payload);
    setSuccess("Appointment created successfully.");
    setFormData({
      petType: "",
      breed: "",
      age: "",
      weight: "",
      services: [],
      notes: "",
    });

    setTimeout( () => {
      onClose();
    }, 2000);
    onClose();
  } catch (error) {
    console.error(error);

   setError(
    error?.response?.data?.message ||
    "Unable to create appointment. Please try again."
  );
  } finally {
    setSubmitting(false);
  }
};

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Appointment Summary */}
      <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <CalendarDays
              size={18}
              className="text-emerald-600"
            />
            <span className="text-sm font-medium">
              {selectedDate}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Clock3
              size={18}
              className="text-emerald-600"
            />

            <span className="text-sm font-medium capitalize">
              {selectedPeriod}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Building2
              size={18}
              className="text-emerald-600"
            />
            <span className="text-sm font-medium">
              {selectedCenter?.name}
            </span>
          </div>
        </div>
      </div>

      {/* Pet Information */}
      <div>
        <h3 className="font-semibold text-lg mb-4">
          Pet Information
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          <select
            required
            value={formData.petType}
            onChange={(e) =>
              handleChange("petType", e.target.value)
            }
            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            <option value="">
              Select Pet Type
            </option>

            <option>Dog</option>
            <option>Cat</option>
            <option>Rabbit</option>
            <option>Bird</option>
          </select>

          <input
            required
            type="text"
            placeholder="Breed"
            value={formData.breed}
            onChange={(e) =>
              handleChange("breed", e.target.value)
            }
            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
          />

          <input
            required
            type="number"
            placeholder="Age"
            value={formData.age}
            onChange={(e) =>
              handleChange("age", e.target.value)
            }
            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
          />

          <input
            type="number"
            placeholder="Weight (kg)"
            value={formData.weight}
            onChange={(e) =>
              handleChange("weight", e.target.value)
            }
            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
      </div>

      {/* Services */}
      <div>
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Stethoscope size={18} />
          Services Required
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {servicesList.map((service) => {
            const selected =
              formData.services.includes(service);

            return (
              <button
                type="button"
                key={service}
                onClick={() =>
                  toggleService(service)
                }
                className={`
                  p-4 rounded-2xl border transition
                  ${
                    selected
                      ? "bg-emerald-500 text-white border-emerald-500"
                      : "bg-white hover:bg-emerald-50"
                  }
                `}
              >
                <div className="flex flex-col items-center gap-2">
                  <PawPrint size={18} />
                  <span className="text-sm">
                    {service}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Notes */}
      <div>
        <h3 className="font-semibold text-lg mb-4">
          Additional Notes
        </h3>

        <textarea
          rows={4}
          placeholder="Tell us about your pet's condition..."
          value={formData.notes}
          onChange={(e) =>
            handleChange("notes", e.target.value)
          }
          className="w-full border rounded-2xl p-4 resize-none focus:ring-2 focus:ring-emerald-500 outline-none"
        />
      </div>

      {error && (
        <div className="mb-4 flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 rounded-xl p-4">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4">
          <CheckCircle2 size={18} />
          {success}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 sm:justify-end pt-4 border-t">
        <button
          type="button"
          onClick={onClose}
          className="px-6 py-3 rounded-xl border hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="
            px-6 py-3
            rounded-xl
            bg-emerald-600
            text-white
            hover:bg-emerald-700
            transition
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
        >
          {submitting
            ? "Booking Appointment..."
            : "Confirm Appointment"}
        </button>
      </div>
    </form>
  );
}