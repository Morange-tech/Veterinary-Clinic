import { Clock3 } from "lucide-react";

const periods = [
  {
    id: "morning",
    label: "Morning",
    hours: "08:00 - 12:00",
  },
  {
    id: "afternoon",
    label: "13:00 - 17:00",
    hours: "13:00 - 17:00",
  },
];

export default function TimePeriodPicker({
  selectedPeriod,
  setSelectedPeriod,
}) {
  return (
    <div className="mt-10">
      <div className="flex items-center gap-2 mb-5">
        <Clock3
          size={20}
          className="text-emerald-600"
        />

        <h3 className="font-semibold text-lg">
          Preferred Visit Period
        </h3>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {Array.isArray(periods) &&
          periods.map((period) => (
          <button
            key={period.id}
            type="button"
            onClick={() =>
              setSelectedPeriod(period.id)
            }
            className={`
              rounded-2xl
              border
              p-5
              text-left
              transition

              ${
                selectedPeriod === period.id
                  ? "border-emerald-600 bg-emerald-50 shadow-lg"
                  : "border-gray-200 hover:border-emerald-400"
              }
            `}
          >
            <h4 className="font-semibold text-lg">
              {period.label}
            </h4>

            <p className="text-gray-500 mt-1">
              {period.hours}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}