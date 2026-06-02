import { Phone, MapPin } from "lucide-react";

const centers = [
  {
    name: "VetCare Main Clinic",
    phone: "09854698789",
    address: "XYZ Street",
  },
  {
    name: "Animal Health Center",
    phone: "0789456321",
    address: "ABC Avenue",
  },
];

const EmergencyModal = () => {
  return (
    <dialog
      id="emergencyModal"
      className="rounded-3xl p-0 w-full max-w-2xl backdrop:bg-black/40"
    >
      <div>
        <div className="bg-red-500 text-white p-5 flex justify-between">
          <h3 className="text-xl font-bold">
            Emergency Veterinary Clinics
          </h3>

          <button
            onClick={() =>
              document
                .getElementById("emergencyModal")
                .close()
            }
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          {centers.map((center) => (
            <div
              key={center.name}
              className="border rounded-xl p-4 mb-4"
            >
              <h4 className="font-bold">
                {center.name}
              </h4>

              <div className="flex gap-2 mt-2">
                <Phone size={18} />
                {center.phone}
              </div>

              <div className="flex gap-2 mt-2">
                <MapPin size={18} />
                {center.address}
              </div>
            </div>
          ))}
        </div>
      </div>
    </dialog>
  );
};

export default EmergencyModal;