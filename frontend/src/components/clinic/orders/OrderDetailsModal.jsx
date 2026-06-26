import { useState } from "react";
import { X, User, Phone, Wallet, Calendar, CheckCircle2 } from "lucide-react";
import OrderStatusBadge from "./OrderStatusBadge";

export default function OrderDetailsModal({
  isOpen,
  order,
  onClose,
  onStatusChange,
}) {
  const [selectedStatus, setSelectedStatus] = useState(order?.status || "");
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen || !order) return null;

  const statusOptions = ["PENDING", "COMPLETED", "CANCELLED"];

  const handleStatusClick = (status) => {
    setSelectedStatus(status);
    setConfirmed(false);
  };

  const handleSave = () => {
    if (confirmed && selectedStatus !== order.status) {
      onStatusChange(order.id, selectedStatus);
      onClose();
    }
  };

  const detailRows = [
    { icon: User, label: "Customer", value: order.customer_name || "Unknown Customer" },
    { icon: Phone, label: "Phone", value: order.phone || "—" },
    { icon: Wallet, label: "Total Amount", value: `FCFA ${Number(order.total_amount).toLocaleString()}` },
    { icon: Calendar, label: "Date", value: order.created_at ? new Date(order.created_at).toLocaleDateString() : "—" },
  ];

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl p-6 shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{order.order_code}</h2>
            <p className="text-sm text-slate-500 mt-1">Order Details</p>
          </div>
          <div className="flex items-center gap-3">
            <OrderStatusBadge status={order.status} />
            <button
              onClick={onClose}
              aria-label="Close"
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <X size={20} strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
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
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-3">Update Status</h3>
          <div className="flex flex-wrap gap-3">
            {statusOptions.map((status) => {
              const isSelected = selectedStatus === status;
              const isConfirmed = isSelected && confirmed;
              return (
                <button
                  key={status}
                  onClick={() => handleStatusClick(status)}
                  className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    isConfirmed
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : isSelected
                      ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  {status === order.status && <CheckCircle2 size={14} className="inline mr-1.5" strokeWidth={2.5} />}
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {selectedStatus !== order.status && (
          <div
            className={`mb-6 rounded-2xl p-5 border ${
              confirmed ? "bg-emerald-50 border-emerald-200" : "bg-amber-50 border-amber-200"
            }`}
          >
            <h4 className={`font-semibold mb-2 ${confirmed ? "text-emerald-700" : "text-amber-700"}`}>
              {confirmed ? "Change Confirmed" : "Status Change Pending"}
            </h4>
            <p className={`text-sm mb-4 ${confirmed ? "text-emerald-700" : "text-amber-700"}`}>
              Current Status: <strong>{order.status}</strong>
              <br />
              New Status: <strong>{selectedStatus}</strong>
              <br />
              <br />
              This change will be recorded in the system and may not be reversible.
            </p>

            {!confirmed ? (
              <button
                onClick={() => setConfirmed(true)}
                className="px-4 py-2 rounded-xl bg-white border border-amber-300 text-amber-700 hover:bg-amber-100 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                Confirm Change
              </button>
            ) : (
              <button
                disabled
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-medium opacity-90 cursor-default"
              >
                Confirmed
              </button>
            )}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            Close
          </button>
          <button
            onClick={handleSave}
            disabled={!confirmed || selectedStatus === order.status}
            className={`px-5 py-2.5 rounded-xl text-white text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
              confirmed && selectedStatus !== order.status
                ? "bg-emerald-600 hover:bg-emerald-700 shadow-sm shadow-emerald-200 active:scale-[0.98]"
                : "bg-slate-300 cursor-not-allowed"
            }`}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
