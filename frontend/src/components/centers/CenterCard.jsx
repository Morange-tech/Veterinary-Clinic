import { MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const CenterCard = ({ center }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition">
      <h3 className="text-3xl font-semibold mb-4">
        {center.name}
      </h3>

      <div className="space-y-3 text-gray-700">
        <div className="flex items-center gap-2">
          <MapPin size={18} />
          <span>{center.address}</span>
        </div>

        <div className="flex items-center gap-2">
          <Phone size={18} />
          <span>{center.contact}</span>
        </div>

        <div className="flex items-center gap-2">
          <Mail size={18} />
          <span>{center.email}</span>
        </div>
      </div>

      <Link
        to={`/appointments/book?center_id=${center.id}`}
        className="inline-block mt-6 bg-emerald-400 hover:bg-emerald-500 text-white px-6 py-3 rounded-full font-semibold transition"
      >
        Book Appointment
      </Link>
    </div>
  );
};

export default CenterCard;