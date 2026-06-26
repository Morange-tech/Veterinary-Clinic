const appointments = [
  {
    id: "#APT-00125",
    client: "Jean Dupont",
    center: "VetCare Douala Akwa",
    dateTime: "May 26, 2025 10:30 AM",
    status: "Scheduled",
    statusColor: "text-emerald-600 bg-emerald-50",
  },
  {
    id: "#APT-00124",
    client: "Marie Claire",
    center: "VetCare Bonanjo",
    dateTime: "May 26, 2025 11:00 AM",
    status: "Scheduled",
    statusColor: "text-emerald-600 bg-emerald-50",
  },
  {
    id: "#APT-00123",
    client: "Paul Mensah",
    center: "VetCare Yaoundé",
    dateTime: "May 26, 2025 02:30 PM",
    status: "Confirmed",
    statusColor: "text-blue-600 bg-blue-50",
  },
  {
    id: "#APT-00122",
    client: "Sophie Martin",
    center: "VetCare Douala Akwa",
    dateTime: "May 26, 2025 03:00 PM",
    status: "Pending",
    statusColor: "text-amber-600 bg-amber-50",
  },
  {
    id: "#APT-00121",
    client: "Ahmed Yusuf",
    center: "VetCare Bonabert",
    dateTime: "May 26, 2025 04:00 PM",
    status: "Scheduled",
    statusColor: "text-emerald-600 bg-emerald-50",
  },
];

export default function RecentAppointmentsTable() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden h-full flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 shrink-0">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">Recent Appointments</h3>
        <a href="#" className="text-teal-600 text-sm font-medium hover:text-teal-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg px-2 py-1">View all</a>
      </div>
      <div className="overflow-auto flex-1">
        <table className="w-full min-w-[520px]">
          <thead className="bg-slate-50 border-b border-slate-100 sticky top-0">
            <tr>
              {["ID", "Client", "Center", "Date & Time", "Status"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {appointments.map((apt) => (
              <tr key={apt.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="px-4 py-3 text-xs font-semibold text-slate-900 whitespace-nowrap">{apt.id}</td>
                <td className="px-4 py-3 text-xs text-slate-700 whitespace-nowrap">{apt.client}</td>
                <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{apt.center}</td>
                <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{apt.dateTime}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${apt.statusColor}`}>
                    {apt.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
