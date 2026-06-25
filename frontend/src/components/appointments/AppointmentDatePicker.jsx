import { CalendarDays } from "lucide-react";

export default function AppointmentDatePicker({
  availability,
  selectedDate,
  setSelectedDate,
}) {
  // 🟢 On filtre le tableau pour retirer les dimanches (getDay() !== 0)
  const filteredAvailability = Array.isArray(availability)
    ? availability.filter((day) => new Date(day.date).getDay() !== 0)
    : [];

  return (
    <div>
      <div className="flex items-center gap-2 mb-5">
        <CalendarDays className="text-emerald-600" size={20} />
        <h3 className="font-semibold text-lg">
          Available Dates
        </h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {/* On utilise maintenant le tableau filtré sans les dimanches */}
        {filteredAvailability.length > 0 ? (
          filteredAvailability.map((day) => (
            <button
              key={day.date}
              onClick={() => setSelectedDate(day.date)}
              disabled={day.remaining === 0}
              className={`
                rounded-2xl p-4 border text-left transition-all
                ${
                  selectedDate === day.date
                    ? "border-emerald-600 bg-emerald-50 shadow-lg"
                    : "border-gray-200 hover:border-emerald-400 hover:shadow-md"
                }
                ${
                  day.remaining === 0
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }
              `}
            >
              <p className="font-semibold">
                {new Date(day.date).toLocaleDateString(
                  "en-US",
                  {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                  }
                )}
              </p>

              <p className="text-sm text-gray-500 mt-2">
                {day.remaining > 0
                  ? `${day.remaining} slots left`
                  : "Fully booked"}
              </p>
            </button>
          ))
        ) : (
          /* Message de sécurité si le tableau est vide après filtrage */
          <p className="text-gray-500 text-sm col-span-full">
            No active dates available during weekdays.
          </p>
        )}
      </div>
    </div>
  );
}
