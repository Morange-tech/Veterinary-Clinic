import {
  Pencil,
  Trash2,
  Phone,
  Star,
} from "lucide-react";

export default function VeterinarianCard({
  veterinarian,
  onEdit,
  onDelete,
}) {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      border
      border-slate-200
      overflow-hidden
      hover:shadow-lg
      transition-all
      duration-300
    "
    >
      <div className="h-48 bg-slate-100">
        <img
          src={
            veterinarian.image_url ||
            "https://placehold.co/600x400"
          }
          alt={veterinarian.first_name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-6">
        <div className="flex justify-between">
          <div>
            <h3 className="text-xl font-bold">
              Dr. {veterinarian.first_name}{" "}
              {veterinarian.last_name}
            </h3>

            <p className="text-slate-500 mt-1">
              {veterinarian.specialty}
            </p>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              veterinarian.is_available
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {veterinarian.is_available
              ? "Available"
              : "Unavailable"}
          </span>
        </div>

        <div className="mt-5 space-y-3">
          <div className="flex justify-between">
            <span className="text-slate-500">
              Experience
            </span>

            <span className="font-medium">
              {
                veterinarian.years_experience
              }{" "}
              Years
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">
              Phone
            </span>

            <span className="font-medium flex items-center gap-2">
              <Phone size={14} />
              {veterinarian.phone}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">
              Rating
            </span>

            <span className="font-medium flex items-center gap-2">
              <Star
                size={16}
                className="text-yellow-500"
              />
              {veterinarian.rating}
            </span>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() =>
              onEdit(veterinarian)
            }
            className="
            flex-1
            bg-blue-50
            text-blue-700
            py-2
            rounded-xl
            flex
            justify-center
            items-center
            gap-2
          "
          >
            <Pencil size={16} />
            Edit
          </button>

          <button
            onClick={() =>
              onDelete(veterinarian.id)
            }
            className="
            flex-1
            bg-red-50
            text-red-700
            py-2
            rounded-xl
            flex
            justify-center
            items-center
            gap-2
          "
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}