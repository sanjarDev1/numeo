import { useState, useCallback, memo, useMemo } from "react";
import type { User } from "../types/user";
import { computePerformanceScore } from "../utils/computeScore";

interface UserDetailsModalProps {
  user: User;
  onClose: () => void;
  onSave: (updated: User) => Promise<void>;
}

function UserDetailsModalInner({
  user,
  onClose,
  onSave,
}: UserDetailsModalProps) {
  const [editedUser, setEditedUser] = useState<User>(user);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const score = useMemo(() => computePerformanceScore(user), [user]);

  const handleChange = useCallback(
    (field: keyof User, value: string | number | boolean) => {
      setEditedUser((prev) => ({ ...prev, [field]: value }));
      setSaveError(null);
      setSaveSuccess(false);
    },
    [],
  );

  const handleSave = useCallback(async () => {
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(false);

    try {
      await onSave(editedUser);
      setSaveSuccess(true);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Update failed");
      setEditedUser(user);
    } finally {
      setIsSaving(false);
    }
  }, [editedUser, onSave, user]);

  const hasChanges =
    editedUser.firstName !== user.firstName ||
    editedUser.lastName !== user.lastName ||
    editedUser.email !== user.email ||
    editedUser.age !== user.age ||
    editedUser.salary !== user.salary ||
    editedUser.department !== user.department ||
    editedUser.isActive !== user.isActive;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="modal-header">
          <img src={user.avatar} alt="" className="modal-avatar" />
          <div>
            <h2>
              {user.firstName} {user.lastName}
            </h2>
            <p className="modal-subtitle">
              {user.department} · {user.country}
            </p>
            <p className="modal-subtitle">
              Performance Score: <strong>{score}</strong>
            </p>
          </div>
        </div>

        {saveError && <div className="toast toast-error">{saveError}</div>}
        {saveSuccess && (
          <div className="toast toast-success">User updated successfully!</div>
        )}

        <div className="modal-form">
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input
              id="firstName"
              type="text"
              value={editedUser.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input
              id="lastName"
              type="text"
              value={editedUser.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={editedUser.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              type="number"
              min={18}
              max={65}
              value={editedUser.age}
              onChange={(e) => handleChange("age", Number(e.target.value))}
            />
          </div>

          <div className="form-group">
            <label htmlFor="salary">Salary ($)</label>
            <input
              id="salary"
              type="number"
              min={30000}
              max={200000}
              value={editedUser.salary}
              onChange={(e) => handleChange("salary", Number(e.target.value))}
            />
          </div>

          <div className="form-group">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              value={editedUser.department}
              onChange={(e) => handleChange("department", e.target.value)}
            >
              {[
                "Engineering",
                "Marketing",
                "Sales",
                "HR",
                "Finance",
                "Operations",
                "Design",
                "Product",
                "Legal",
                "Support",
              ].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group form-group-checkbox">
            <label htmlFor="isActive">
              <input
                id="isActive"
                type="checkbox"
                checked={editedUser.isActive}
                onChange={(e) => handleChange("isActive", e.target.checked)}
              />
              Active
            </label>
          </div>
        </div>

        <div className="modal-info">
          <p>
            <strong>ID:</strong> {user.id}
          </p>
          <p>
            <strong>Joined:</strong> {user.joinDate}
          </p>
        </div>

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={isSaving || !hasChanges}
          >
            {isSaving ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export const UserDetailsModal = memo(UserDetailsModalInner);
