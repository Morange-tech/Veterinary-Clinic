import { CheckCircle2, Clock, AlertTriangle, CalendarDays } from "lucide-react";

export default function RecentAppointments({ appointments = [] }) {
  const getStatusStyle = (status) => {
    const styles = {
      APPROVED: {
        container: "bg-emerald-50 text-emerald-700",
        icon: <CheckCircle2 size={14} strokeWidth={2.5} />,
        label: "Approved",
      },
      PENDING: {
        container: "bg-amber-50 text-amber-700",
        icon: <Clock size={14} strokeWidth={2.5} />,
        label: "Pending",
      },
      CANCELLED: {
        container: "bg-red-50 text-red-700",
        icon: <AlertTriangle size={14} strokeWidth={2.5} />,
        label: "Cancelled",
      },
      COMPLETED: {
        container: "bg-blue-50 text-blue-700",
        icon: <CheckCircle2 size={14} strokeWidth={2.5} />,
        label: "Completed",
      },
    };
    return styles[status] || styles.PENDING;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-slate-900">Recent Appointments</h2>
        <span className="text-xs text-slate-400">{appointments.length} total</span>
      </div>

      {appointments.length === 0 ? (
        <div className="py-10 text-center">
          <CalendarDays size={32} className="mx-auto text-slate-300 mb-3" strokeWidth={1.5} />
          <p className="text-slate-500 font-medium text-sm">No appointments scheduled</p>
        </div>
      ) : (
        <div className="space-y-3">
          {appointments.map((apt) => {
            const style = getStatusStyle(apt.status);
            return (
              <div
                key={apt.id}
                className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 transition-all duration-200 border border-slate-100 group"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 group-hover:text-emerald-700 truncate">{apt.petName}</p>
                  <p className="text-sm text-slate-500 truncate">{apt.ownerName}</p>
                </div>
                <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${style.container}`}>
                  {style.icon}
                  {style.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}