import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { useNavigate } from "react-router-dom";
import { clinicTheme } from "../../admin/clinics/clinicTheme";

const appointments = [
  { id: "#APT-00125", client: "Jean Dupont",   center: "VetCare Douala Akwa", dateTime: "May 26, 2025 10:30 AM", status: "Scheduled" },
  { id: "#APT-00124", client: "Marie Claire",  center: "VetCare Bonanjo",     dateTime: "May 26, 2025 11:00 AM", status: "Scheduled" },
  { id: "#APT-00123", client: "Paul Mensah",   center: "VetCare Yaoundé",     dateTime: "May 26, 2025 02:30 PM", status: "Confirmed" },
  { id: "#APT-00122", client: "Sophie Martin", center: "VetCare Douala Akwa", dateTime: "May 26, 2025 03:00 PM", status: "Pending"   },
  { id: "#APT-00121", client: "Ahmed Yusuf",   center: "VetCare Bonabert",    dateTime: "May 26, 2025 04:00 PM", status: "Scheduled" },
];

const statusColors = {
  Scheduled: "bg-emerald-100 text-emerald-700",
  Confirmed:  "bg-blue-100 text-blue-700",
  Pending:    "bg-amber-100 text-amber-700",
  Cancelled:  "bg-red-100 text-red-700",
};

function StatusCell({ value }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColors[value] || "bg-slate-100 text-slate-600"}`}>
      {value}
    </span>
  );
}

export default function RecentAppointmentsTable() {
  const navigate = useNavigate();

  const columnDefs = useMemo(() => [
    { field: "id",       headerName: "ID",          flex: 0.9, minWidth: 110, cellClass: "font-semibold text-slate-900" },
    { field: "client",   headerName: "Client",       flex: 1,   minWidth: 120 },
    { field: "center",   headerName: "Center",       flex: 1.2, minWidth: 150 },
    { field: "dateTime", headerName: "Date & Time",  flex: 1.3, minWidth: 160 },
    { field: "status",   headerName: "Status",       flex: 0.8, minWidth: 110, cellRenderer: StatusCell },
  ], []);

  const defaultColDef = useMemo(() => ({
    sortable: true,
    resizable: true,
  }), []);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 shrink-0">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">Recent Appointments</h3>
        <button
          onClick={() => navigate("/admin/appointments")}
          className="text-teal-600 text-sm font-medium hover:text-teal-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg px-2 py-1"
        >
          View all
        </button>
      </div>
      <div style={{ height: 320 }}>
        <AgGridReact
          theme={clinicTheme}
          rowData={appointments}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          rowHeight={46}
          headerHeight={44}
          suppressRowClickSelection
        />
      </div>
    </div>
  );
}
