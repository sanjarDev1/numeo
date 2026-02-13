import { memo, useMemo } from "react";
import type { User } from "../types/user";
import { computePerformanceScore } from "../utils/computeScore";

interface UserRowProps {
  user: User;
  onClick: (user: User) => void;
  style: React.CSSProperties;
}

function getScoreColor(score: number): string {
  if (score >= 70) return "#22c55e";
  if (score >= 40) return "#eab308";
  return "#ef4444";
}

function UserRowInner({ user, onClick, style }: UserRowProps) {
  // Expensive computation — memoized at the component level via React.memo
  const score = useMemo(() => computePerformanceScore(user), [user]);
  const scoreColor = getScoreColor(score);

  return (
    <div
      className="user-row"
      style={style}
      onClick={() => onClick(user)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") onClick(user);
      }}
    >
      <div className="user-cell user-cell-avatar">
        <img src={user.avatar} alt="" className="user-avatar" loading="lazy" />
      </div>
      <div className="user-cell user-cell-name">
        {user.firstName} {user.lastName}
      </div>
      <div className="user-cell user-cell-email">{user.email}</div>
      <div className="user-cell user-cell-age">{user.age}</div>
      <div className="user-cell user-cell-department">{user.department}</div>
      <div className="user-cell user-cell-country">{user.country}</div>
      <div className="user-cell user-cell-salary">
        ${user.salary.toLocaleString()}
      </div>
      <div className="user-cell user-cell-score">
        <span className="score-badge" style={{ backgroundColor: scoreColor }}>
          {score}
        </span>
      </div>
      <div className="user-cell user-cell-status">
        <span
          className={`status-dot ${user.isActive ? "active" : "inactive"}`}
        />
        {user.isActive ? "Active" : "Inactive"}
      </div>
    </div>
  );
}

export const UserRow = memo(UserRowInner);
