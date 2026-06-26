import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "VetCare Douala Akwa", value: 245, color: "#14b8a6" },
  { name: "VetCare Bonanjo", value: 198, color: "#0284c7" },
  { name: "VetCare Yaoundé", value: 176, color: "#f59e0b" },
  { name: "VetCare Bonabert", value: 145, color: "#a855f7" },
  { name: "Other Centers", value: 92, color: "#ec4899" },
];

const total = data.reduce((acc, d) => acc + d.value, 0);

export default function AppointmentsByCenter() {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">Appointments by Center</h3>
        <button className="text-teal-600 text-sm font-medium hover:text-teal-700 transition-colors whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg px-2 py-1">
          This Month
        </button>
      </div>

      {/*
        Fluid donut chart:
        - ResponsiveContainer fills 100% width automatically
        - aspect-ratio container keeps height proportional on every screen size
        - innerRadius / outerRadius as percentages scale with the container
      */}
      <div className="w-full" style={{ aspectRatio: "4 / 3", minHeight: 160, maxHeight: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="40%"
              outerRadius="68%"
              paddingAngle={2}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              {data.map((item, index) => (
                <Cell key={`cell-${index}`} fill={item.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`${value} appointments`, name]}
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: "10px",
                fontSize: 12,
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/*
        Legend:
        - single column on xs
        - two columns from sm upward so it never overflows
      */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <div
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-slate-700 truncate">{item.name}</span>
            </div>
            <span className="text-sm font-semibold text-slate-900 shrink-0 ml-2">
              {item.value}{" "}
              <span className="text-slate-400 font-normal text-xs">
                ({((item.value / total) * 100).toFixed(1)}%)
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
