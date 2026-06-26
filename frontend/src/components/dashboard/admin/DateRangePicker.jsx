import { useState } from "react";
import { CalendarDays } from "lucide-react";

function toInputValue(date) {
  return date.toISOString().split("T")[0]; // "YYYY-MM-DD"
}

export default function DateRangePicker({ onChange }) {
  const today = new Date();

  // Default: last 7 days
  const defaultEnd = toInputValue(today);
  const defaultStart = toInputValue(new Date(today.setDate(today.getDate() - 6)));

  const [start, setStart] = useState(defaultStart);
  const [end,   setEnd]   = useState(defaultEnd);

  const handleChange = (newStart, newEnd) => {
    // notify parent — use these values to query your DB
    if (onChange) onChange({ start: newStart, end: newEnd });
  };

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm shrink-0 focus-within:ring-2 focus-within:ring-teal-500 focus-within:border-teal-500 transition-all duration-200">
      <CalendarDays size={15} className="text-teal-600 shrink-0" strokeWidth={2} />

      <input
        type="date"
        value={start}
        max={end}
        onChange={(e) => { setStart(e.target.value); handleChange(e.target.value, end); }}
        className="text-sm font-medium text-slate-700 bg-transparent border-none outline-none cursor-pointer"
      />

      <span className="text-slate-400 text-sm">–</span>

      <input
        type="date"
        value={end}
        min={start}
        onChange={(e) => { setEnd(e.target.value); handleChange(start, e.target.value); }}
        className="text-sm font-medium text-slate-700 bg-transparent border-none outline-none cursor-pointer"
      />
    </div>
  );
}
