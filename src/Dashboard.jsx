import React, { useState, useRef } from "react";
import { useEmployeeData } from "./hooks/useEmployeeData";
import GridToolbar from "./components/GridtoolBar";
import EmployeeGrid from "./components/EmployeeGrid";
import StatsOverview from "./components/StatsOverview";

export default function Dashboard() {
  const { loading, employees } = useEmployeeData();
  const [pageSize, setPageSize] = useState(20);
  const [quickFilterText, setQuickFilterText] = useState("");
  const gridApiRef = useRef(null);

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading employees...</div>;
  }

  return (
    <div>
      {/* Stats Section */}
      <StatsOverview employees={employees} />

      {/* Grid Toolbar */}
      <GridToolbar
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        onQuickFilterChange={setQuickFilterText}
        onExportCsv={() => gridApiRef.current?.exportCsv()}
        onResetColumns={() => gridApiRef.current?.resetColumns()}
      />

      {/* Employee Grid */}
      <EmployeeGrid
        rowData={employees}
        pageSize={pageSize}
        quickFilterText={quickFilterText}
        onGridReadyRef={(api) => (gridApiRef.current = api)}
      />
    </div>
  );
}
