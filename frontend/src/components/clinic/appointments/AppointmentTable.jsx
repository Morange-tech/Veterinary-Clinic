import AppointmentStatusBadge from "./AppointmentStatusBadge";

export default function AppointmentTable({
  appointments,
  onView,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 text-left border-b border-slate-100">
              <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Pet</th>
              <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Owner</th>
              <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Date</th>
              <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Time</th>
              <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
              <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Action</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment) => (
              <tr
                key={appointment.id}
                className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors duration-200"
              >
                <td className="p-4 font-semibold text-slate-900">{appointment.petName}</td>
                <td className="p-4 text-slate-600">{appointment.ownerName}</td>
                <td className="p-4 text-slate-600">{appointment.date}</td>
                <td className="p-4 text-slate-600">{appointment.time}</td>
                <td className="p-4">
                  <AppointmentStatusBadge status={appointment.status} />
                </td>
                <td className="p-4">
                  <button
                    onClick={() => onView(appointment)}
                    className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg px-2 py-1"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {appointments.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-slate-500 text-sm font-medium">No appointments found</p>
          <p className="text-slate-400 text-xs mt-1">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}