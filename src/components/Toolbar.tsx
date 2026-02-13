import { memo } from "react";

interface ToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  departmentFilter: string;
  onDepartmentChange: (value: string) => void;
  departments: string[];
  activeOnly: boolean;
  onActiveOnlyChange: (value: boolean) => void;
  totalCount: number;
  filteredCount: number;
}

function ToolbarInner({
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  departments,
  activeOnly,
  onActiveOnlyChange,
  totalCount,
  filteredCount,
}: ToolbarProps) {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <div className="search-wrapper">
          <svg
            className="search-icon"
            viewBox="0 0 20 20"
            fill="currentColor"
            width="18"
            height="18"
          >
            <path
              fillRule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clipRule="evenodd"
            />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, email, country…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button
              className="search-clear"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <select
          className="filter-select"
          value={departmentFilter}
          onChange={(e) => onDepartmentChange(e.target.value)}
        >
          <option value="">All Departments</option>
          {departments.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <label className="filter-checkbox">
          <input
            type="checkbox"
            checked={activeOnly}
            onChange={(e) => onActiveOnlyChange(e.target.checked)}
          />
          Active only
        </label>
      </div>

      <div className="toolbar-right">
        <span className="result-count">
          {filteredCount === totalCount
            ? `${totalCount.toLocaleString()} users`
            : `${filteredCount.toLocaleString()} of ${totalCount.toLocaleString()} users`}
        </span>
      </div>
    </div>
  );
}

export const Toolbar = memo(ToolbarInner);
