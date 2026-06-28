import { useState, useMemo, useCallback } from "react";
import { ShoppingCart, Search, Filter, Grid3X3, List, Building2, User, Calendar, Pencil, AlertTriangle, X } from "lucide-react";
import { AgGridReact } from "ag-grid-react";
import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";
import { clinicTheme } from "../../components/admin/clinics/clinicTheme";

const INITIAL_ORDERS = [
  { id: "#ORD-00563", customer: "Jean Dupont",   center: "VetCare Douala Akwa", amount: 85000,  status: "Completed",  date: "May 26, 2025" },
  { id: "#ORD-00562", customer: "Marie Claire",  center: "VetCare Bonanjo",     amount: 45000,  status: "Processing", date: "May 26, 2025" },
  { id: "#ORD-00561", customer: "Paul Mensah",   center: "VetCare Yaoundé",     amount: 120000, status: "Pending",    date: "May 26, 2025" },
  { id: "#ORD-00560", customer: "Sophie Martin", center: "VetCare Bonabert",    amount: 60000,  status: "Completed",  date: "May 25, 2025" },
  { id: "#ORD-00559", customer: "Ahmed Yusuf",   center: "VetCare Douala Akwa", amount: 95000,  status: "Processing", date: "May 25, 2025" },
  { id: "#ORD-00558", customer: "Fatima Ngo",    center: "VetCare Limbe",       amount: 32000,  status: "Completed",  date: "May 25, 2025" },
  { id: "#ORD-00557", customer: "Emile Tchamba", center: "VetCare Bamenda",     amount: 18500,  status: "Cancelled",  date: "May 24, 2025" },
  { id: "#ORD-00556", customer: "Grace Fon",     center: "VetCare Bonanjo",     amount: 74000,  status: "Completed",  date: "May 24, 2025" },
  { id: "#ORD-00555", customer: "Boris Njoya",   center: "VetCare Yaoundé",     amount: 51000,  status: "Pending",    date: "May 23, 2025" },
  { id: "#ORD-00554", customer: "Carine Mballa", center: "VetCare Bafoussam",   amount: 29000,  status: "Processing", date: "May 23, 2025" },
];

const STATUS_COLORS = {
  Completed:  { badge: "bg-emerald-100 text-emerald-700" },
  Processing: { badge: "bg-blue-100 text-blue-700"       },
  Pending:    { badge: "bg-amber-100 text-amber-700"     },
  Cancelled:  { badge: "bg-red-100 text-red-700"         },
};

const STATUSES = ["All", "Completed", "Processing", "Pending", "Cancelled"];

const inputCls = "w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500";
const labelCls = "block text-xs font-semibold text-slate-600 mb-1.5";

function StatusBadge({ value }) {
  const c = STATUS_COLORS[value] || { badge: "bg-slate-100 text-slate-600" };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${c.badge}`}>
      {value}
    </span>
  );
}

function OrderCard({ order, onEdit }) {
  const c = STATUS_COLORS[order.status] || { badge: "bg-slate-100 text-slate-600" };
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-all duration-200 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <span className="text-xs font-bold text-slate-500">{order.id}</span>
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${c.badge}`}>{order.status}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
          <User size={16} className="text-teal-700" strokeWidth={2} />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900">{order.customer}</p>
          <p className="text-lg font-bold text-teal-700">{order.amount.toLocaleString("en-US")} <span className="text-xs font-medium text-slate-400">FCFA</span></p>
        </div>
      </div>
      <div className="pt-2 border-t border-slate-100 space-y-1.5">
        <p className="text-xs text-slate-600 flex items-center gap-2">
          <Building2 size={13} className="text-teal-600" strokeWidth={2} />
          {order.center}
        </p>
        <p className="text-xs text-slate-600 flex items-center gap-2">
          <Calendar size={13} className="text-teal-600" strokeWidth={2} />
          {order.date}
        </p>
      </div>
      <button
        onClick={() => onEdit(order)}
        className="mt-1 flex items-center gap-1.5 text-xs font-medium text-teal-600 hover:text-teal-800 transition-colors self-end"
      >
        <Pencil size={13} strokeWidth={2} /> Edit
      </button>
    </div>
  );
}

function ConfirmDialog({ open, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm flex flex-col gap-4 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
            <AlertTriangle size={20} className="text-amber-600" strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Confirm changes</p>
            <p className="text-xs text-slate-500 mt-0.5">Are you sure you want to save these modifications to this order?</p>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors">
            Cancel
          </button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition-colors">
            Yes, save changes
          </button>
        </div>
      </div>
    </div>
  );
}

function EditOrderModal({ order, onClose, onSave }) {
  const [form, setForm] = useState({ ...order });
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "amount" ? Number(value) : value }));
  };

  const handleConfirm = () => {
    setShowConfirm(false);
    onSave(form);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col z-10 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-100 flex items-center justify-center shrink-0">
                <Pencil size={16} className="text-teal-700" strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Edit Order</p>
                <p className="text-xs text-slate-500">{order.id}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
              <X size={18} strokeWidth={2} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto max-h-[65vh] space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Customer Name</label>
                <input name="customer" value={form.customer} onChange={handleChange} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Amount (FCFA)</label>
                <input name="amount" type="number" value={form.amount} onChange={handleChange} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Clinic / Center</label>
              <input name="center" value={form.center} onChange={handleChange} className={inputCls} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Date</label>
                <input name="date" value={form.date} onChange={handleChange} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Status</label>
                <select name="status" value={form.status} onChange={handleChange} className={inputCls}>
                  <option value="Completed">Completed</option>
                  <option value="Processing">Processing</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-100">
            <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button onClick={() => setShowConfirm(true)} className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition-colors">
              Save changes
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog open={showConfirm} onConfirm={handleConfirm} onCancel={() => setShowConfirm(false)} />
    </>
  );
}

export default function OrdersMonitoring() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [viewMode, setViewMode] = useState("grid");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editTarget, setEditTarget] = useState(null);

  const handleSave = useCallback((updated) => {
    setOrders((prev) => prev.map((o) => o.id === updated.id ? updated : o));
    setEditTarget(null);
  }, []);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchStatus = statusFilter === "All" || o.status === statusFilter;
      const term = search.toLowerCase();
      const matchSearch = !term ||
        o.id.toLowerCase().includes(term) ||
        o.customer.toLowerCase().includes(term) ||
        o.center.toLowerCase().includes(term);
      return matchStatus && matchSearch;
    });
  }, [orders, search, statusFilter]);

  const ActionCell = useCallback(({ data }) => (
    <button
      onClick={() => setEditTarget(data)}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 hover:bg-teal-100 text-xs font-medium transition-colors"
    >
      <Pencil size={13} strokeWidth={2} /> Edit
    </button>
  ), []);

  const columnDefs = useMemo(() => [
    { field: "id",       headerName: "ID",       flex: 1,   minWidth: 120, cellClass: "font-semibold text-slate-900" },
    { field: "customer", headerName: "Customer", flex: 1.2, minWidth: 140 },
    { field: "center",   headerName: "Center",   flex: 1.6, minWidth: 180 },
    {
      field: "amount",
      headerName: "Amount",
      flex: 1.1,
      minWidth: 140,
      cellClass: "font-semibold text-teal-700",
      valueFormatter: (p) => `${p.value.toLocaleString("en-US")} FCFA`,
    },
    { field: "status",  headerName: "Status", flex: 1,   minWidth: 120, cellRenderer: StatusBadge },
    { field: "date",    headerName: "Date",   flex: 1,   minWidth: 130 },
    { headerName: "Action", flex: 0.7, minWidth: 90, sortable: false, filter: false, cellRenderer: ActionCell },
  ], [ActionCell]);

  const defaultColDef = useMemo(() => ({ sortable: true, resizable: true }), []);

  const stats = useMemo(() => {
    const revenue = orders.filter(o => o.status === "Completed").reduce((s, o) => s + o.amount, 0);
    return {
      total:      orders.length,
      completed:  orders.filter(o => o.status === "Completed").length,
      processing: orders.filter(o => o.status === "Processing").length,
      pending:    orders.filter(o => o.status === "Pending").length,
      cancelled:  orders.filter(o => o.status === "Cancelled").length,
      revenue,
    };
  }, [orders]);

  return (
    <DashboardLayout>
      <div className="w-full space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <div className="p-2 rounded-xl bg-teal-100 text-teal-700">
              <ShoppingCart size={24} strokeWidth={2} />
            </div>
            Orders Monitoring
          </h1>
          <p className="text-slate-500 text-sm mt-1">Track and monitor all orders placed across every clinic.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: "Total Orders",   value: stats.total,      color: "bg-slate-100 text-slate-700",     fmt: (v) => v },
            { label: "Completed",      value: stats.completed,  color: "bg-emerald-100 text-emerald-700", fmt: (v) => v },
            { label: "Processing",     value: stats.processing, color: "bg-blue-100 text-blue-700",       fmt: (v) => v },
            { label: "Pending",        value: stats.pending,    color: "bg-amber-100 text-amber-700",     fmt: (v) => v },
            { label: "Cancelled",      value: stats.cancelled,  color: "bg-red-100 text-red-700",         fmt: (v) => v },
            { label: "Revenue (FCFA)", value: stats.revenue,    color: "bg-teal-100 text-teal-700",       fmt: (v) => v.toLocaleString("en-US") },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col gap-1">
              <p className="text-xs text-slate-500 font-medium truncate">{s.label}</p>
              <p className="text-xl font-bold text-slate-900 truncate">{s.fmt(s.value)}</p>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full self-start ${s.color}`}>{s.label.split(" ")[0]}</span>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col gap-3">
          {/* Row 1 — Search + View toggle */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" strokeWidth={2} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search ID, customer, center..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div className="flex items-center gap-2 ml-auto shrink-0">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-xl border transition-colors ${viewMode === "grid" ? "bg-teal-600 text-white border-teal-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
              >
                <Grid3X3 size={18} strokeWidth={2} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-xl border transition-colors ${viewMode === "list" ? "bg-teal-600 text-white border-teal-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
              >
                <List size={18} strokeWidth={2} />
              </button>
            </div>
          </div>
          {/* Row 2 — Filter pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={14} className="text-slate-400 shrink-0" strokeWidth={2} />
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  statusFilter === s ? "bg-teal-600 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {viewMode === "grid" ? (
          filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((order) => <OrderCard key={order.id} order={order} onEdit={setEditTarget} />)}
            </div>
          ) : (
            <div className="text-center py-16 rounded-2xl border border-slate-100 bg-white">
              <ShoppingCart size={48} className="mx-auto text-slate-300 mb-3" strokeWidth={2} />
              <p className="text-slate-500 font-medium">No orders found</p>
              <p className="text-slate-400 text-sm">Try adjusting your search or filter</p>
            </div>
          )
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <AgGridReact
              theme={clinicTheme}
              rowData={filtered}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              rowHeight={48}
              headerHeight={46}
              suppressRowClickSelection
              domLayout="autoHeight"
              pagination
              paginationPageSize={10}
              paginationPageSizeSelector={[10, 20, 50]}
            />
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editTarget && (
        <EditOrderModal
          order={editTarget}
          onClose={() => setEditTarget(null)}
          onSave={handleSave}
        />
      )}
    </DashboardLayout>
  );
}
