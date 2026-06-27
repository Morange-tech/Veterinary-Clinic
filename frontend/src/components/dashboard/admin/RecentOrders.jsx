import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { useNavigate } from "react-router-dom";
import { clinicTheme } from "../../admin/clinics/clinicTheme";

const orders = [
  { id: "#ORD-00563", center: "VetCare Douala Akwa", customer: "Jean Dupont",   amount: 85000,  status: "Completed",  date: "May 26, 2025" },
  { id: "#ORD-00562", center: "VetCare Bonanjo",     customer: "Marie Claire",  amount: 45000,  status: "Processing", date: "May 26, 2025" },
  { id: "#ORD-00561", center: "VetCare Yaoundé",     customer: "Paul Mensah",   amount: 120000, status: "Pending",    date: "May 26, 2025" },
  { id: "#ORD-00560", center: "VetCare Bonabert",    customer: "Sophie Martin", amount: 60000,  status: "Completed",  date: "May 25, 2025" },
  { id: "#ORD-00559", center: "VetCare Douala Akwa", customer: "Ahmed Yusuf",   amount: 95000,  status: "Processing", date: "May 25, 2025" },
];

const statusColors = {
  Completed:  "bg-emerald-100 text-emerald-700",
  Processing: "bg-blue-100 text-blue-700",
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

export default function RecentOrders() {
  const navigate = useNavigate();

  const columnDefs = useMemo(() => [
    { field: "id",       headerName: "ID",       flex: 0.9, minWidth: 110, cellClass: "font-semibold text-slate-900" },
    { field: "center",   headerName: "Center",   flex: 1.2, minWidth: 140 },
    { field: "customer", headerName: "Customer", flex: 1,   minWidth: 120 },
    {
      field: "amount",
      headerName: "Amount",
      flex: 0.9,
      minWidth: 120,
      cellClass: "font-semibold text-teal-700",
      valueFormatter: (p) => `${p.value.toLocaleString("en-US")} FCFA`,
    },
    { field: "status",   headerName: "Status",   flex: 0.8, minWidth: 110, cellRenderer: StatusCell },
    { field: "date",     headerName: "Date",     flex: 0.9, minWidth: 110 },
  ], []);

  const defaultColDef = useMemo(() => ({
    sortable: true,
    resizable: true,
  }), []);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 shrink-0">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">Recent Orders</h3>
        <button
          onClick={() => navigate("/admin/orders")}
          className="text-teal-600 text-sm font-medium hover:text-teal-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg px-2 py-1"
        >
          View all
        </button>
      </div>
      <div style={{ height: 320 }}>
        <AgGridReact
          theme={clinicTheme}
          rowData={orders}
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
