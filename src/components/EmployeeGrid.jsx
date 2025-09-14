import React, { useMemo, useRef, useCallback, useEffect } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { formatCurrency, formatDate } from "../utils";

export default function EmployeeGrid({
  rowData,
  pageSize,
  quickFilterText,
  onGridReadyRef
}) {
  const gridApiRef = useRef(null);
  const gridColumnApiRef = useRef(null);

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      minWidth: 120,
      flex: 1
    }),
    []
  );

  const columnDefs = useMemo(
    () => [
      {
        headerName: "ID",
        field: "id",
        maxWidth: 100,
        checkboxSelection: true,
        headerCheckboxSelection: true
      },
      {
        headerName: "Name",
        valueGetter: (params) =>
          `${params.data.firstName} ${params.data.lastName}`,
        field: "name",
        filter: "agTextColumnFilter"
      },
      {
        headerName: "Email",
        field: "email",
        filter: "agTextColumnFilter",
        minWidth: 220,
      },
      { headerName: "Department", field: "department", filter: "agSetColumnFilter" },
      { headerName: "Position", field: "position" },
      {
        headerName: "Salary",
        field: "salary",
        filter: "agNumberColumnFilter",
        valueFormatter: (p) => formatCurrency(p.value)
      },
      {
        headerName: "Hire Date",
        field: "hireDate",
        filter: "agDateColumnFilter",
        valueFormatter: (p) => formatDate(p.value)
      },
      { headerName: "Location", field: "location" },
      {
        headerName: "Performance",
        field: "performanceRating",
        filter: "agNumberColumnFilter",
        maxWidth: 140
      },
      {
        headerName: "Active",
        field: "isActive",
        filter: "agSetColumnFilter",
        valueFormatter: (p) => (p.value ? "Yes" : "No"),
        maxWidth: 120
      }
    ],
    []
  );

  const onGridReady = useCallback(
    (params) => {
      gridApiRef.current = params.api;
      gridColumnApiRef.current = params.columnApi;
      params.api.sizeColumnsToFit();
      params.api.paginationSetPageSize(pageSize);


      if (onGridReadyRef) {
        onGridReadyRef({
          exportCsv: () =>
            gridApiRef.current?.exportDataAsCsv({
              fileName: "employees_data.csv"
            }),
          resetColumns: () => {
            gridColumnApiRef.current?.resetColumnState();
            gridApiRef.current?.sizeColumnsToFit();
          }
        });
      }
    },
    [pageSize, onGridReadyRef]
  );


  useEffect(() => {
    if (gridApiRef.current) {
      gridApiRef.current.setQuickFilter(quickFilterText);
    }
  }, [quickFilterText]);


  useEffect(() => {
    if (gridApiRef.current) {
      gridApiRef.current.paginationSetPageSize(pageSize);
    }
  }, [pageSize]);

  return (
    <div className="grid-wrapper ag-theme-alpine card">
      <AgGridReact
        onGridReady={onGridReady}
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        pagination={true}
        paginationPageSize={pageSize}
        rowSelection="multiple"
        animateRows={true}
        suppressRowClickSelection={true}
        enableCellTextSelection={true}
      />
    </div>
  );
}