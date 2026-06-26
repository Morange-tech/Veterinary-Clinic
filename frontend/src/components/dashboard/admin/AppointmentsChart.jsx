import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { date: "May 20", value: 120 },
  { date: "May 21", value: 140 },
  { date: "May 22", value: 100 },
  { date: "May 23", value: 160 },
  { date: "May 24", value: 110 },
  { date: "May 25", value: 80 },
  { date: "May 26", value: 130 },
];

export default function AppointmentsChart() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm h-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">Appointments Overview</h3>
        <button className="text-teal-600 text-sm font-medium hover:text-teal-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg px-2 py-1">This Week</button>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="date"
            stroke="#94a3b8"
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            stroke="#94a3b8"
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            domain={[0, 180]}
            ticks={[0, 40, 80, 120, 160]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: "10px",
              fontSize: 12,
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#0d9488"
            strokeWidth={2.5}
            dot={{ fill: "#0d9488", r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, fill: "#0f766e" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
