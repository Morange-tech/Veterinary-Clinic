import EmptyState from "../ui/EmptyState";
import AppointmentStatusBadge from "../clinic/appointments/AppointmentStatusBadge";

export default function AppointmentTable({ appointments }) {
  const isEmpty = !Array.isArray(appointments) || appointments.length === 0;

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold text-slate-800">Appointment History</h2>
      </div>

      {isEmpty ? (
        <EmptyState
          type="appointment"
          compact
          title="No appointments yet"
          description="Book your first appointment to see it here."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr className="text-slate-500 font-medium text-sm">
                <th className="p-4 text-left">ID / Code</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Clinic Code</th>
                <th className="p-4 text-left">Pet & Breed</th>
                <th className="p-4 text-left">Service</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((appointment, index) => {
                const period = appointment.preferred_period || appointment.PrefferedPeriod || "Slot";

                return (
                  <tr
                    key={`history-row-${appointment.id || index}`}
                    className="border-t hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="p-4 font-semibold text-slate-700">#{appointment.id}</td>
                    <td className="p-4 text-slate-600">
                      {appointment.appointmentDate || appointment.appointment_date}{" "}
                      <span className="text-xs text-slate-400 capitalize">({period})</span>
                    </td>
                    <td className="p-4 text-slate-600">Center #{appointment.centerId || appointment.center_id}</td>
                    <td className="p-4 text-slate-600">
                      <span className="font-semibold">{appointment.petType || appointment.pet_type}</span>{" "}
                      <span className="text-xs text-slate-400">({appointment.breed})</span>
                    </td>
                    <td className="p-4 text-slate-600 text-sm font-medium">
                      {Array.isArray(appointment.services)
                        ? appointment.services.join(", ")
                        : appointment.service || "General Care"}
                    </td>
                    <td className="p-4">
                      <AppointmentStatusBadge status={appointment.status} />
                    </td>
                    <td className="p-4">
                      <button className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm transition-colors cursor-pointer">
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
