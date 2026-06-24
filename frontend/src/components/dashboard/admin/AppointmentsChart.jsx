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
    <div className="bg-white rounded-2xl p-6 border border-gray-100 h-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-bold text-gray-900">Appointments Overview</h3>
        <button className="text-emerald-600 text-sm font-medium hover:text-emerald-700">This Week</button>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="date"
            stroke="#9ca3af"
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            stroke="#9ca3af"
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            domain={[0, 180]}
            ticks={[0, 40, 80, 120, 160]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              fontSize: 12,
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#10b981"
            strokeWidth={2.5}
            dot={{ fill: "#10b981", r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, fill: "#059669" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
