import { CheckCircle2, Clock, AlertTriangle, CalendarDays } from "lucide-react";

export default function RecentAppointments({ appointments = [] }) {
  const getStatusColor = (status) => {
    const colors = {
      APPROVED: "bg-emerald-100 text-emerald-700 border-emerald-200",
      PENDING: "bg-yellow-100 text-yellow-700 border-yellow-200",
      CANCELLED: "bg-red-100 text-red-700 border-red-200",
      COMPLETED: "bg-blue-100 text-blue-700 border-blue-200",
    };
    return colors[status] || colors.PENDING;
  };

  const getStatusIcon = (status) => {
    const icons = {
      APPROVED: <CheckCircle2 size={16} />,
      PENDING: <Clock size={16} />,
      CANCELLED: <AlertTriangle size={16} />,
    };
    return icons[status] || null;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Appointments</h2>

      {appointments.length === 0 ? (
        <div className="py-8 text-center">
          <CalendarDays size={32} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500 font-medium">No appointments scheduled</p>
        </div>
      ) : (
        <div className="space-y-3">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-emerald-50 transition-all duration-300 border border-gray-100 group"
            >
              <div className="flex-1">
                <p className="font-semibold text-gray-900 group-hover:text-emerald-700">{apt.petName}</p>
                <p className="text-sm text-gray-500">{apt.ownerName}</p>
              </div>
              <span className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border ${getStatusColor(apt.status)}`}>
                {getStatusIcon(apt.status)}
                {apt.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}