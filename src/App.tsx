import { useState, useCallback } from "react";
import { useUsers } from "./hooks/useUsers";
import { UsersTable } from "./components/UsersTable";
import { UserDetailsModal } from "./components/UserDetailsModal";
import { Toolbar } from "./components/Toolbar";
import { LoadingState } from "./components/LoadingState";
import { ErrorState } from "./components/ErrorState";
import { EmptyState } from "./components/EmptyState";
import type { User } from "./types/user";
import "./App.css";

function App() {
  const {
    filteredUsers,
    allUsers,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    sortConfig,
    setSortConfig,
    departmentFilter,
    setDepartmentFilter,
    activeOnly,
    setActiveOnly,
    departments,
    updateUser,
    retry,
  } = useUsers();

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleRowClick = useCallback((user: User) => {
    setSelectedUser(user);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedUser(null);
  }, []);

  const handleSaveUser = useCallback(
    async (updated: User) => {
      await updateUser(updated);
      setSelectedUser(updated);
    },
    [updateUser],
  );

  if (error && allUsers.length === 0) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>Users Dashboard</h1>
        </header>
        <ErrorState message={error} onRetry={retry} />
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>👥 Users Dashboard</h1>
        <p className="app-subtitle">
          High-volume dataset with 10,000 virtualized rows
        </p>
      </header>

      {isLoading ? (
        <LoadingState />
      ) : (
        <>
          <Toolbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            departmentFilter={departmentFilter}
            onDepartmentChange={setDepartmentFilter}
            departments={departments}
            activeOnly={activeOnly}
            onActiveOnlyChange={setActiveOnly}
            totalCount={allUsers.length}
            filteredCount={filteredUsers.length}
          />

          {filteredUsers.length === 0 ? (
            <EmptyState />
          ) : (
            <UsersTable
              users={filteredUsers}
              sortConfig={sortConfig}
              onSortChange={setSortConfig}
              onRowClick={handleRowClick}
            />
          )}
        </>
      )}

      {selectedUser && (
        <UserDetailsModal
          user={selectedUser}
          onClose={handleCloseModal}
          onSave={handleSaveUser}
        />
      )}
    </div>
  );
}

export default App;
