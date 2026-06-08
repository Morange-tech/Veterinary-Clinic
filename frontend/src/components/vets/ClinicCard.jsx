import { MapPin, Star, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function ClinicCard({
  clinic,
}) {
  return (
    <div
      className="
        bg-white
        rounded-3xl
        border
        border-slate-200
        p-6
        hover:shadow-lg
        transition
      "
    >
      <h3 className="text-xl font-bold">
        {clinic.name}
      </h3>

      <div className="flex items-center gap-2 mt-3 text-slate-600">
        <MapPin size={16} />
        {clinic.address}
      </div>

      <div className="flex items-center gap-2 mt-2 text-slate-600">
        <Users size={16} />
        {clinic.veterinarians} veterinarians
      </div>

      <div className="flex items-center gap-2 mt-2 text-amber-500">
        <Star size={16} />
        {clinic.rating}
      </div>

      <Link
        to={`/center/${clinic.id}`}
        className="
          mt-5
          inline-block
          bg-emerald-600
          hover:bg-emerald-700
          text-white
          px-5
          py-3
          rounded-xl
        "
      >
        View Doctors
      </Link>
    </div>
  );
}