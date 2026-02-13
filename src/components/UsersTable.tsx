import { useRef, useCallback, memo } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import type { User, SortConfig, SortField } from "../types/user";
import { UserRow } from "./UserRow";

interface UsersTableProps {
  users: User[];
  sortConfig: SortConfig;
  onSortChange: (config: SortConfig) => void;
  onRowClick: (user: User) => void;
}

const COLUMNS: { label: string; field?: SortField; className: string }[] = [
  { label: "", className: "user-cell-avatar" },
  { label: "Name", field: "firstName", className: "user-cell-name" },
  { label: "Email", field: "email", className: "user-cell-email" },
  { label: "Age", field: "age", className: "user-cell-age" },
  {
    label: "Department",
    field: "department",
    className: "user-cell-department",
  },
  { label: "Country", field: "country", className: "user-cell-country" },
  { label: "Salary", field: "salary", className: "user-cell-salary" },
  { label: "Score", className: "user-cell-score" },
  { label: "Status", className: "user-cell-status" },
];

const ROW_HEIGHT = 56;

function UsersTableInner({
  users,
  sortConfig,
  onSortChange,
  onRowClick,
}: UsersTableProps) {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: users.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 10,
  });

  const handleSort = useCallback(
    (field: SortField) => {
      onSortChange({
        field,
        direction:
          sortConfig.field === field && sortConfig.direction === "asc"
            ? "desc"
            : "asc",
      });
    },
    [sortConfig, onSortChange],
  );

  // Stable row click handler
  const handleRowClick = useCallback(
    (user: User) => onRowClick(user),
    [onRowClick],
  );

  return (
    <div className="table-container">
      {/* Header */}
      <div className="table-header">
        {COLUMNS.map((col) => (
          <div
            key={col.label || "avatar"}
            className={`header-cell ${col.className}`}
            onClick={col.field ? () => handleSort(col.field!) : undefined}
            role={col.field ? "button" : undefined}
            style={{ cursor: col.field ? "pointer" : "default" }}
          >
            {col.label}
            {col.field && sortConfig.field === col.field && (
              <span className="sort-indicator">
                {sortConfig.direction === "asc" ? " ▲" : " ▼"}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Virtualized body */}
      <div ref={parentRef} className="table-body">
        <div
          style={{
            height: `${virtualizer.getTotalSize()}px`,
            width: "100%",
            position: "relative",
          }}
        >
          {virtualizer.getVirtualItems().map((virtualRow) => {
            const user = users[virtualRow.index];
            return (
              <UserRow
                key={user.id}
                user={user}
                onClick={handleRowClick}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: `${virtualRow.size}px`,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export const UsersTable = memo(UsersTableInner);
