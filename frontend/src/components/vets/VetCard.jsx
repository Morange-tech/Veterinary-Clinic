import { Star, Stethoscope } from "lucide-react";

export default function VetCard({
  vet,
  onSelectSlot,
}) {
  return (
    <div className="bg-white border rounded-3xl p-6">

      <h3 className="text-xl font-bold">
        {vet.name}
      </h3>

      <div className="flex items-center gap-2 mt-2 text-slate-600">
        <Stethoscope size={16} />
        {vet.specialty}
      </div>

      <div className="flex items-center gap-2 mt-2 text-amber-500">
        <Star size={16} />
        {vet.rating}
      </div>

      <div className="mt-5">
        <p className="font-medium mb-3">
          Available Today
        </p>

        <div className="flex flex-wrap gap-2">
          {vet.availableSlots.map(
            (slot) => (
              <button
                key={slot}
                onClick={() =>
                  onSelectSlot(
                    vet,
                    slot
                  )
                }
                className="
                  px-4
                  py-2
                  rounded-xl
                  border
                  hover:bg-emerald-600
                  hover:text-white
                  transition
                "
              >
                {slot}
              </button>
            )
          )}
        </div>
      </div>

    </div>
  );
}