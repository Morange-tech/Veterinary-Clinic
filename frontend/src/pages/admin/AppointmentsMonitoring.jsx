import { useState, useMemo, useCallback } from "react";
import { Calendar, Search, Filter, Grid3X3, List, Clock, Building2, User, Pencil, AlertTriangle, X } from "lucide-react";
import { AgGridReact } from "ag-grid-react";
import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";
import { clinicTheme } from "../../components/admin/clinics/clinicTheme";

const INITIAL_APPOINTMENTS = [
  { id: "#APT-00125", client: "Jean Dupont",   pet: "Max",   center: "VetCare Douala Akwa", date: "May 26, 2025", time: "10:30 AM", status: "Scheduled" },
  { id: "#APT-00124", client: "Marie Claire",  pet: "Luna",  center: "VetCare Bonanjo",     date: "May 26, 2025", time: "11:00 AM", status: "Scheduled" },
  { id: "#APT-00123", client: "Paul Mensah",   pet: "Bella", center: "VetCare Yaoundé",     date: "May 26, 2025", time: "02:30 PM", status: "Pending"   },
  { id: "#APT-00122", client: "Sophie Martin", pet: "Rocky", center: "VetCare Douala Akwa", date: "May 26, 2025", time: "03:00 PM", status: "Pending"   },
  { id: "#APT-00121", client: "Ahmed Yusuf",   pet: "Coco",  center: "VetCare Bonabert",    date: "May 26, 2025", time: "04:00 PM", status: "Scheduled" },
  { id: "#APT-00120", client: "Fatima Ngo",    pet: "Rex",   center: "VetCare Limbe",       date: "May 25, 2025", time: "09:00 AM", status: "Scheduled" },
  { id: "#APT-00119", client: "Emile Tchamba", pet: "Mimi",  center: "VetCare Bamenda",     date: "May 25, 2025", time: "10:00 AM", status: "Cancelled" },
  { id: "#APT-00118", client: "Grace Fon",     pet: "Kiki",  center: "VetCare Bonanjo",     date: "May 25, 2025", time: "11:30 AM", status: "Scheduled" },
  { id: "#APT-00117", client: "Boris Njoya",   pet: "Simba", center: "VetCare Yaoundé",     date: "May 24, 2025", time: "02:00 PM", status: "Pending"   },
  { id: "#APT-00116", client: "Carine Mballa", pet: "Tiger", center: "VetCare Bafoussam",   date: "May 24, 2025", time: "03:30 PM", status: "Cancelled" },
];

const STATUS_COLORS = {
  Scheduled: { badge: "bg-emerald-100 text-emerald-700" },
  Pending:   { badge: "bg-amber-100 text-amber-700"    },
  Cancelled: { badge: "bg-red-100 text-red-700"        },
};

const STATUSES = ["All", "Scheduled", "Pending", "Cancelled"];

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

function AppointmentCard({ apt, onEdit }) {
  const c = STATUS_COLORS[apt.status] || { badge: "bg-slate-100 text-slate-600" };
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-all duration-200 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <span className="text-xs font-bold text-slate-500">{apt.id}</span>
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${c.badge}`}>{apt.status}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
          <User size={16} className="text-teal-700" strokeWidth={2} />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900">{apt.client}</p>
          <p className="text-xs text-slate-500">Pet: {apt.pet}</p>
        </div>
      </div>
      <div className="pt-2 border-t border-slate-100 space-y-1.5">
        <p className="text-xs text-slate-600 flex items-center gap-2">
          <Building2 size={13} className="text-teal-600" strokeWidth={2} />
          {apt.center}
        </p>
        <p className="text-xs text-slate-600 flex items-center gap-2">
          <Calendar size={13} className="text-teal-600" strokeWidth={2} />
          {apt.date}
        </p>
        <p className="text-xs text-slate-600 flex items-center gap-2">
          <Clock size={13} className="text-teal-600" strokeWidth={2} />
          {apt.time}
        </p>
      </div>
      <button
        onClick={() => onEdit(apt)}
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
            <p className="text-xs text-slate-500 mt-0.5">Are you sure you want to save these modifications to this appointment?</p>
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

function EditAppointmentModal({ apt, onClose, onSave }) {
  const [form, setForm] = useState({ ...apt });
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveClick = () => setShowConfirm(true);

  const handleConfirm = () => {
    setShowConfirm(false);
    onSave(form);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col z-10 overflow-hidden">
          {/* Modal header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-100 flex items-center justify-center shrink-0">
                <Pencil size={16} className="text-teal-700" strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Edit Appointment</p>
                <p className="text-xs text-slate-500">{apt.id}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
              <X size={18} strokeWidth={2} />
            </button>
          </div>

          {/* Modal body */}
          <div className="p-6 overflow-y-auto max-h-[65vh] space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Client Name</label>
                <input name="client" value={form.client} onChange={handleChange} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Pet Name</label>
                <input name="pet" value={form.pet} onChange={handleChange} className={inputCls} />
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
                <label className={labelCls}>Time</label>
                <input name="time" value={form.time} onChange={handleChange} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Status</label>
              <select name="status" value={form.status} onChange={handleChange} className={inputCls}>
                <option value="Scheduled">Scheduled</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Modal footer */}
          <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-100">
            <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button onClick={handleSaveClick} className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition-colors">
              Save changes
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog open={showConfirm} onConfirm={handleConfirm} onCancel={() => setShowConfirm(false)} />
    </>
  );
}

export default function AppointmentsMonitoring() {
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [viewMode, setViewMode] = useState("grid");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editTarget, setEditTarget] = useState(null);

  const handleSave = useCallback((updated) => {
    setAppointments((prev) => prev.map((a) => a.id === updated.id ? updated : a));
    setEditTarget(null);
  }, []);

  const filtered = useMemo(() => {
    return appointments.filter((a) => {
      const matchStatus = statusFilter === "All" || a.status === statusFilter;
      const term = search.toLowerCase();
      const matchSearch = !term ||
        a.id.toLowerCase().includes(term) ||
        a.client.toLowerCase().includes(term) ||
        a.pet.toLowerCase().includes(term) ||
        a.center.toLowerCase().includes(term);
      return matchStatus && matchSearch;
    });
  }, [appointments, search, statusFilter]);

  const ActionCell = useCallback(({ data }) => (
    <button
      onClick={() => setEditTarget(data)}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 hover:bg-teal-100 text-xs font-medium transition-colors"
    >
      <Pencil size={13} strokeWidth={2} /> Edit
    </button>
  ), []);

  const columnDefs = useMemo(() => [
    { field: "id",     headerName: "ID",     flex: 1,   minWidth: 120, cellClass: "font-semibold text-slate-900" },
    { field: "client", headerName: "Client", flex: 1.2, minWidth: 140 },
    { field: "pet",    headerName: "Pet",    flex: 0.8, minWidth: 100 },
    { field: "center", headerName: "Center", flex: 1.6, minWidth: 180 },
    { field: "date",   headerName: "Date",   flex: 1,   minWidth: 130 },
    { field: "time",   headerName: "Time",   flex: 0.8, minWidth: 100 },
    { field: "status", headerName: "Status", flex: 1,   minWidth: 120, cellRenderer: StatusBadge },
    { headerName: "Action", flex: 0.7, minWidth: 90, sortable: false, filter: false, cellRenderer: ActionCell },
  ], [ActionCell]);

  const defaultColDef = useMemo(() => ({ sortable: true, resizable: true }), []);

  const stats = useMemo(() => ({
    total:     appointments.length,
    scheduled: appointments.filter(a => a.status === "Scheduled").length,
    pending:   appointments.filter(a => a.status === "Pending").length,
    cancelled: appointments.filter(a => a.status === "Cancelled").length,
  }), [appointments]);

  return (
    <DashboardLayout>
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
              <div className="p-2 rounded-xl bg-teal-100 text-teal-700">
                <Calendar size={24} strokeWidth={2} />
              </div>
              Appointments Monitoring
            </h1>
            <p className="text-slate-500 text-sm mt-1">Track and monitor all appointments across every clinic.</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total",     value: stats.total,     color: "bg-slate-100 text-slate-700"     },
            { label: "Scheduled", value: stats.scheduled, color: "bg-emerald-100 text-emerald-700" },
            { label: "Pending",   value: stats.pending,   color: "bg-amber-100 text-amber-700"     },
            { label: "Cancelled", value: stats.cancelled, color: "bg-red-100 text-red-700"         },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col gap-1">
              <p className="text-xs text-slate-500 font-medium">{s.label}</p>
              <p className="text-2xl font-bold text-slate-900">{s.value}</p>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full self-start ${s.color}`}>{s.label}</span>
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
                placeholder="Search ID, client, pet, center..."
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
              {filtered.map((apt) => <AppointmentCard key={apt.id} apt={apt} onEdit={setEditTarget} />)}
            </div>
          ) : (
            <div className="text-center py-16 rounded-2xl border border-slate-100 bg-white">
              <Calendar size={48} className="mx-auto text-slate-300 mb-3" strokeWidth={2} />
              <p className="text-slate-500 font-medium">No appointments found</p>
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
        <EditAppointmentModal
          apt={editTarget}
          onClose={() => setEditTarget(null)}
          onSave={handleSave}
        />
      )}
    </DashboardLayout>
  );
}
