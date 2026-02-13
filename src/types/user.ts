export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  country: string;
  department: string;
  salary: number;
  joinDate: string;
  isActive: boolean;
  avatar: string;
}

export type SortField =
  | "firstName"
  | "lastName"
  | "email"
  | "age"
  | "country"
  | "department"
  | "salary"
  | "joinDate";
export type SortDirection = "asc" | "desc";

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}
