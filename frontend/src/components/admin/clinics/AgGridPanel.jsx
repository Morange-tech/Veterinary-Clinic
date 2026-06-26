import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { clinicTheme } from "./clinicTheme";

const gridCenterHeaderStyles = `
  .ag-grid-panel .ag-header-cell-center .ag-header-cell-label {
    justify-content: center;
  }
  .ag-grid-panel .ag-header-cell-text {
    text-align: center;
    width: 100%;
  }
`;

export default function AgGridPanel({ columnDefs, rowData, height = 280, className = "" }) {
  const centeredColumns = useMemo(() => {
    return columnDefs.map((col) => ({
      ...col,
      headerClass: [col.headerClass, "ag-header-cell-center"].filter(Boolean).join(" "),
    }));
  }, [columnDefs]);

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      floatingFilter: true,
    }),
    []
  );

  return (
    <div className={`w-full rounded-2xl overflow-hidden border border-slate-100 shadow-sm ag-grid-panel ${className}`} style={{ height }}>
      <style>{gridCenterHeaderStyles}</style>
      <AgGridReact
        theme={clinicTheme}
        rowData={rowData}
        columnDefs={centeredColumns}
        defaultColDef={defaultColDef}
        pagination={rowData.length > 5}
        paginationPageSize={5}
        paginationPageSizeSelector={[5, 10, 20, 50]}
        suppressRowClickSelection={true}
        rowHeight={52}
        headerHeight={50}
      />
    </div>
  );
}
