import { Pencil, Trash2, Phone, Star, Briefcase } from "lucide-react";

export default function VeterinarianCard({
  veterinarian,
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md hover:border-slate-200 transition-all duration-200 flex flex-col">
      <div className="h-48 bg-slate-100">
        <img
          src={veterinarian.image_url || "https://placehold.co/600x400?text=No+Image"}
          alt={`Dr. ${veterinarian.first_name} ${veterinarian.last_name}`}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-slate-900 truncate">
              Dr. {veterinarian.first_name} {veterinarian.last_name}
            </h3>
            <p className="text-sm text-slate-500 mt-0.5 truncate">{veterinarian.specialty}</p>
          </div>
          <span
            className={`flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold ${
              veterinarian.is_available
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {veterinarian.is_available ? "Available" : "Unavailable"}
          </span>
        </div>

        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500 flex items-center gap-2">
              <Briefcase size={16} className="text-slate-400" strokeWidth={2} />
              Experience
            </span>
            <span className="font-semibold text-slate-900">{veterinarian.years_experience} Years</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500 flex items-center gap-2">
              <Phone size={16} className="text-slate-400" strokeWidth={2} />
              Phone
            </span>
            <span className="font-semibold text-slate-900">{veterinarian.phone}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500 flex items-center gap-2">
              <Star size={16} className="text-slate-400" strokeWidth={2} />
              Rating
            </span>
            <span className="font-semibold text-slate-900 flex items-center gap-1">
              <Star size={14} className="fill-amber-400 text-amber-400" strokeWidth={2} />
              {veterinarian.rating}
            </span>
          </div>
        </div>

        <div className="flex gap-3 mt-6 pt-5 border-t border-slate-100">
          <button
            onClick={() => onEdit(veterinarian)}
            className="flex-1 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 py-2 rounded-xl flex justify-center items-center gap-2 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <Pencil size={16} strokeWidth={2} />
            Edit
          </button>

          <button
            onClick={() => onDelete(veterinarian.id)}
            className="flex-1 bg-white border border-slate-200 text-red-600 hover:bg-red-50 hover:border-red-200 py-2 rounded-xl flex justify-center items-center gap-2 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <Trash2 size={16} strokeWidth={2} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}