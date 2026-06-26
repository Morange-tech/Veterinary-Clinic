import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { clinicTheme } from "./clinicTheme";

const gridCenterHeaderStyles = `
  .clinics-grid .ag-header-cell-center .ag-header-cell-label {
    justify-content: center;
  }
  .clinics-grid .ag-header-cell-text {
    text-align: center;
    width: 100%;
  }
`;

function StatusBadge({ value }) {
  const isActive = value === "active";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
        isActive ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
      }`}
    >
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}

function ActionsCell({ data, onView, onEdit, onToggleStatus }) {
  return (
    <div className="flex items-center gap-2 h-full">
      <button
        onClick={() => onView(data.id)}
        aria-label={`View details for ${data.name}`}
        className="p-2 rounded-xl text-teal-600 hover:bg-teal-50 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
      >
        <Eye size={18} strokeWidth={2} />
      </button>
      <button
        onClick={() => onEdit(data)}
        aria-label={`Edit ${data.name}`}
        className="p-2 rounded-xl text-blue-600 hover:bg-blue-50 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <Pencil size={18} strokeWidth={2} />
      </button>
      <button
        onClick={() => onToggleStatus(data.id)}
        aria-label={data.status === "active" ? `Deactivate ${data.name}` : `Activate ${data.name}`}
        className={`p-2 rounded-xl transition-all duration-200 outline-none focus-visible:ring-2 ${
          data.status === "active"
            ? "text-red-600 hover:bg-red-50 focus-visible:ring-red-500"
            : "text-emerald-600 hover:bg-emerald-50 focus-visible:ring-emerald-500"
        }`}
      >
        <Trash2 size={18} strokeWidth={2} />
      </button>
    </div>
  );
}

export default function ClinicsTable({ clinics, onView, onEdit, onToggleStatus }) {
  const columnDefs = useMemo(
    () => [
      {
        field: "name",
        headerName: "Clinic Name",
        flex: 1.5,
        minWidth: 160,
        headerClass: "ag-header-cell-center",
        cellClass: "font-semibold text-slate-900",
      },
      {
        field: "address",
        headerName: "Address",
        flex: 2,
        minWidth: 200,
        headerClass: "ag-header-cell-center",
        cellClass: "text-slate-600",
      },
      {
        field: "manager",
        headerName: "Manager",
        flex: 1.2,
        minWidth: 140,
        headerClass: "ag-header-cell-center",
        cellClass: "text-slate-700",
      },
      {
        field: "contact",
        headerName: "Contact",
        flex: 1,
        minWidth: 130,
        headerClass: "ag-header-cell-center",
        cellClass: "text-slate-600",
      },
      {
        field: "created_at",
        headerName: "Created At",
        flex: 1,
        minWidth: 120,
        headerClass: "ag-header-cell-center",
        valueFormatter: (params) =>
          new Date(params.value + "T00:00:00").toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          }),
        cellClass: "text-slate-600",
      },
      {
        field: "status",
        headerName: "Status",
        flex: 0.8,
        minWidth: 110,
        headerClass: "ag-header-cell-center",
        cellRenderer: StatusBadge,
        sortable: true,
      },
      {
        headerName: "Actions",
        flex: 1,
        minWidth: 140,
        headerClass: "ag-header-cell-center",
        sortable: false,
        filter: false,
        cellRenderer: ({ data }) => (
          <ActionsCell data={data} onView={onView} onEdit={onEdit} onToggleStatus={onToggleStatus} />
        ),
      },
    ],
    [onView, onEdit, onToggleStatus]
  );

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      floatingFilter: true,
    }),
    []
  );

  const sortedClinics = useMemo(() => {
    return [...clinics].sort((a, b) => {
      if (a.status === b.status) return a.name.localeCompare(b.name);
      return a.status === "inactive" ? 1 : -1;
    });
  }, [clinics]);

  return (
    <div className="w-full h-[500px] rounded-2xl overflow-hidden border border-slate-100 shadow-sm clinics-grid">
      <style>{gridCenterHeaderStyles}</style>
      <AgGridReact
        theme={clinicTheme}
        rowData={sortedClinics}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        pagination={true}
        paginationPageSize={10}
        paginationPageSizeSelector={[10, 20, 50]}
        suppressRowClickSelection={true}
        rowHeight={56}
        headerHeight={52}
      />
    </div>
  );
}
