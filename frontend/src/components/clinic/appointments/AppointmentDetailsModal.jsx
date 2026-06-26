import { X, Calendar, Clock, User, PawPrint, FileText } from "lucide-react";
import AppointmentStatusBadge from "./AppointmentStatusBadge";

export default function AppointmentDetailsModal({
  appointment,
  onClose,
  onApprove,
  onCancel,
  onComplete,
}) {
  if (!appointment) return null;

  const detailRows = [
    { icon: PawPrint, label: "Pet", value: appointment.petName },
    { icon: User, label: "Owner", value: appointment.ownerName },
    { icon: Calendar, label: "Date", value: appointment.date },
    { icon: Clock, label: "Time", value: appointment.time },
    { icon: FileText, label: "Reason", value: appointment.reason },
  ];

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl p-6 w-full max-w-xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Appointment Details</h2>
            <p className="text-sm text-slate-500 mt-1">Review and manage appointment</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <div className="space-y-4">
          {detailRows.map((row) => {
            const Icon = row.icon;
            return (
              <div key={row.label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
                  <Icon size={18} strokeWidth={2} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{row.label}</p>
                  <p className="text-sm font-semibold text-slate-900">{row.value}</p>
                </div>
              </div>
            );
          })}

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
              <span className="text-xs font-bold">S</span>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Status</p>
              <AppointmentStatusBadge status={appointment.status} />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-slate-100">
          <button
            className="flex-1 min-w-[120px] bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-medium shadow-sm shadow-emerald-200 active:scale-[0.98] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            onClick={() => onApprove(appointment.id)}
          >
            Approve
          </button>

          <button
            className="flex-1 min-w-[120px] bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-medium shadow-sm shadow-blue-200 active:scale-[0.98] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            onClick={() => onComplete(appointment.id)}
          >
            Complete
          </button>

          <button
            className="flex-1 min-w-[120px] bg-white border border-slate-200 hover:border-red-300 hover:bg-red-50 text-red-600 px-4 py-2.5 rounded-xl font-medium active:scale-[0.98] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
            onClick={() => onCancel(appointment.id)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}