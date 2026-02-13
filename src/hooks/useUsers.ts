import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import type { User, SortConfig } from "../types/user";
import { generateUsers } from "../utils/generateUsers";
import { useDebounce } from "./useDebounce";

const USER_COUNT = 10_000;

interface UseUsersReturn {
  filteredUsers: User[];
  allUsers: User[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  sortConfig: SortConfig;
  setSortConfig: (config: SortConfig) => void;
  departmentFilter: string;
  setDepartmentFilter: (dept: string) => void;
  activeOnly: boolean;
  setActiveOnly: (v: boolean) => void;
  departments: string[];
  updateUser: (updated: User) => Promise<void>;
  retry: () => void;
}

export function useUsers(): UseUsersReturn {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: "firstName",
    direction: "asc",
  });
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [activeOnly, setActiveOnly] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 400);

  const prevUsersRef = useRef<User[]>([]);

  const loadUsers = useCallback(() => {
    setIsLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      try {
        const users = generateUsers(USER_COUNT);
        setAllUsers(users);
        setIsLoading(false);
      } catch {
        setError("Failed to load users. Please try again.");
        setIsLoading(false);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    const cleanup = loadUsers();
    return cleanup;
  }, [loadUsers]);

  const departments = useMemo(() => {
    const set = new Set(allUsers.map((u) => u.department));
    return Array.from(set).sort();
  }, [allUsers]);

  const filteredUsers = useMemo(() => {
    let result = allUsers;

    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (u) =>
          u.firstName.toLowerCase().includes(q) ||
          u.lastName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.country.toLowerCase().includes(q),
      );
    }

    if (departmentFilter) {
      result = result.filter((u) => u.department === departmentFilter);
    }

    if (activeOnly) {
      result = result.filter((u) => u.isActive);
    }

    const { field, direction } = sortConfig;
    const dir = direction === "asc" ? 1 : -1;

    result = [...result].sort((a, b) => {
      const aVal = a[field];
      const bVal = b[field];

      if (typeof aVal === "string" && typeof bVal === "string") {
        return aVal.localeCompare(bVal) * dir;
      }
      if (typeof aVal === "number" && typeof bVal === "number") {
        return (aVal - bVal) * dir;
      }
      return 0;
    });

    return result;
  }, [allUsers, debouncedSearch, sortConfig, departmentFilter, activeOnly]);

  const updateUser = useCallback(
    async (updated: User): Promise<void> => {
      prevUsersRef.current = allUsers;

      setAllUsers((prev) =>
        prev.map((u) => (u.id === updated.id ? updated : u)),
      );

      return new Promise<void>((resolve, reject) => {
        setTimeout(() => {
          if (Math.random() < 0.25) {
            setAllUsers(prevUsersRef.current);
            reject(
              new Error(
                "Server error: update failed. Changes have been rolled back.",
              ),
            );
          } else {
            resolve();
          }
        }, 600);
      });
    },
    [allUsers],
  );

  return {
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
    retry: loadUsers,
  };
}
