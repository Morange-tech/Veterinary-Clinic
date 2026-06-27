import { useState, useMemo } from "react";
import { Calendar, Search, Filter, Grid3X3, List, Clock, Building2, User } from "lucide-react";
import { AgGridReact } from "ag-grid-react";
import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";
import { clinicTheme } from "../../components/admin/clinics/clinicTheme";

const ALL_APPOINTMENTS = [
  { id: "#APT-00125", client: "Jean Dupont",    pet: "Max",    center: "VetCare Douala Akwa", date: "May 26, 2025", time: "10:30 AM", status: "Scheduled" },
  { id: "#APT-00124", client: "Marie Claire",   pet: "Luna",   center: "VetCare Bonanjo",     date: "May 26, 2025", time: "11:00 AM", status: "Scheduled" },
  { id: "#APT-00123", client: "Paul Mensah",    pet: "Bella",  center: "VetCare Yaoundé",     date: "May 26, 2025", time: "02:30 PM", status: "Confirmed" },
  { id: "#APT-00122", client: "Sophie Martin",  pet: "Rocky",  center: "VetCare Douala Akwa", date: "May 26, 2025", time: "03:00 PM", status: "Pending"   },
  { id: "#APT-00121", client: "Ahmed Yusuf",    pet: "Coco",   center: "VetCare Bonabert",    date: "May 26, 2025", time: "04:00 PM", status: "Scheduled" },
  { id: "#APT-00120", client: "Fatima Ngo",     pet: "Rex",    center: "VetCare Limbe",       date: "May 25, 2025", time: "09:00 AM", status: "Completed" },
  { id: "#APT-00119", client: "Emile Tchamba",  pet: "Mimi",   center: "VetCare Bamenda",     date: "May 25, 2025", time: "10:00 AM", status: "Cancelled" },
  { id: "#APT-00118", client: "Grace Fon",      pet: "Kiki",   center: "VetCare Bonanjo",     date: "May 25, 2025", time: "11:30 AM", status: "Completed" },
  { id: "#APT-00117", client: "Boris Njoya",    pet: "Simba",  center: "VetCare Yaoundé",     date: "May 24, 2025", time: "02:00 PM", status: "Confirmed" },
  { id: "#APT-00116", client: "Carine Mballa",  pet: "Tiger",  center: "VetCare Bafoussam",   date: "May 24, 2025", time: "03:30 PM", status: "Pending"   },
];

const STATUS_COLORS = {
  Scheduled: { badge: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500" },
  Confirmed:  { badge: "bg-blue-100 text-blue-700",      dot: "bg-blue-500"     },
  Pending:    { badge: "bg-amber-100 text-amber-700",    dot: "bg-amber-500"    },
  Completed:  { badge: "bg-teal-100 text-teal-700",      dot: "bg-teal-500"     },
  Cancelled:  { badge: "bg-red-100 text-red-700",        dot: "bg-red-500"      },
};

const STATUSES = ["All", "Scheduled", "Confirmed", "Pending", "Completed", "Cancelled"];

function StatusBadge({ value }) {
  const c = STATUS_COLORS[value] || { badge: "bg-slate-100 text-slate-600" };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${c.badge}`}>
      {value}
    </span>
  );
}

function AppointmentCard({ apt }) {
  const c = STATUS_COLORS[apt.status] || { badge: "bg-slate-100 text-slate-600", dot: "bg-slate-400" };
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
    </div>
  );
}

export default function AppointmentsMonitoring() {
  const [viewMode, setViewMode] = useState("grid");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    return ALL_APPOINTMENTS.filter((a) => {
      const matchStatus = statusFilter === "All" || a.status === statusFilter;
      const term = search.toLowerCase();
      const matchSearch = !term ||
        a.id.toLowerCase().includes(term) ||
        a.client.toLowerCase().includes(term) ||
        a.pet.toLowerCase().includes(term) ||
        a.center.toLowerCase().includes(term);
      return matchStatus && matchSearch;
    });
  }, [search, statusFilter]);

  const columnDefs = useMemo(() => [
    { field: "id",     headerName: "ID",     flex: 1,   minWidth: 120, cellClass: "font-semibold text-slate-900" },
    { field: "client", headerName: "Client", flex: 1.2, minWidth: 140 },
    { field: "pet",    headerName: "Pet",    flex: 0.8, minWidth: 100 },
    { field: "center", headerName: "Center", flex: 1.6, minWidth: 180 },
    { field: "date",   headerName: "Date",   flex: 1,   minWidth: 130 },
    { field: "time",   headerName: "Time",   flex: 0.8, minWidth: 100 },
    { field: "status", headerName: "Status", flex: 1,   minWidth: 120, cellRenderer: StatusBadge },
  ], []);

  const defaultColDef = useMemo(() => ({ sortable: true, resizable: true }), []);

  const stats = useMemo(() => ({
    total:     ALL_APPOINTMENTS.length,
    scheduled: ALL_APPOINTMENTS.filter(a => a.status === "Scheduled").length,
    confirmed: ALL_APPOINTMENTS.filter(a => a.status === "Confirmed").length,
    pending:   ALL_APPOINTMENTS.filter(a => a.status === "Pending").length,
    completed: ALL_APPOINTMENTS.filter(a => a.status === "Completed").length,
    cancelled: ALL_APPOINTMENTS.filter(a => a.status === "Cancelled").length,
  }), []);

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
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: "Total",     value: stats.total,     color: "bg-slate-100 text-slate-700"    },
            { label: "Scheduled", value: stats.scheduled, color: "bg-emerald-100 text-emerald-700"},
            { label: "Confirmed", value: stats.confirmed, color: "bg-blue-100 text-blue-700"      },
            { label: "Pending",   value: stats.pending,   color: "bg-amber-100 text-amber-700"    },
            { label: "Completed", value: stats.completed, color: "bg-teal-100 text-teal-700"      },
            { label: "Cancelled", value: stats.cancelled, color: "bg-red-100 text-red-700"        },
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
              {filtered.map((apt) => <AppointmentCard key={apt.id} apt={apt} />)}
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
    </DashboardLayout>
  );
}
