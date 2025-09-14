import React from "react";
import { FiDownload, FiSearch } from "react-icons/fi";

export default function GridToolbar({
  pageSize,
  onPageSizeChange,
  onQuickFilterChange,
  onExportCsv,
  onResetColumns
}) {
  return (
    <div className="toolbar">
      <div className="input-search">
        <FiSearch />
        <input
          placeholder="Search within all cols..."
          onChange={(e) => onQuickFilterChange(e.target.value)}
        />
      </div>

      <select
        className="select"
        value={pageSize}
        onChange={(e) => onPageSizeChange(Number(e.target.value))}
      >
        <option value={5}>5 / page</option>
        <option value={10}>10 / page</option>
        <option value={20}>20 / page</option>
        <option value={50}>50 / page</option>
      </select>

      <button className="btn" onClick={onExportCsv}>
        <FiDownload /> Export CSV
      </button>
      <button
        className="btn"
        onClick={onResetColumns}
        style={{ background: "#374151" }}
      >
        Reset Columns
      </button>
    </div>
  );
}
