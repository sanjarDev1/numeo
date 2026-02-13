# High-Volume Users Dashboard

A performant React application that renders **10,000 users** with row virtualization, debounced search, sorting, filtering, and optimistic updates.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

### Data & Table
- **10,000 users** generated with `@faker-js/faker` (deterministic seed)
- **Row virtualization** via `@tanstack/react-virtual` - only visible rows are rendered
- **Sortable columns** - click any header (Name, Email, Age, Department, Country, Salary, Join Date)
- **Debounced search** (~400ms) - searches name, email, and country
- **Department filter** dropdown
- **Active-only** checkbox filter

### Performance
- **Virtualized rendering**: only ~20-30 rows in the DOM at any time regardless of dataset size
- **Expensive computation**: each row computes a Performance Score using iterative hashing (500 iterations) - memoized with `useMemo`; only recalculated when the user object changes
- **React.memo** on all key components (UserRow, UsersTable, Toolbar, UserDetailsModal) to prevent unnecessary re-renders
- **Stable callback refs** via `useCallback` - no new function identity on every render
- **Debounced search** prevents filtering on every keystroke

### User Interaction
- **Row click** opens a details modal
- **Editable fields**: First Name, Last Name, Email, Age, Salary, Department, Active status
- **Optimistic updates**: changes are applied immediately to the UI before server confirmation
- **Simulated random failure** (~25% chance): on failure, changes are rolled back and an error message is shown

### UI States
- **Loading** - spinner shown during initial 800ms data generation
- **Error** - full-page error with retry button
- **Empty** - shown when search/filter returns no results

## Architecture

```
src/
  types/user.ts             - TypeScript interfaces
  utils/generateUsers.ts    - Mock data generator (10k users)
  utils/computeScore.ts     - Expensive per-row computation
  hooks/useDebounce.ts      - Generic debounce hook
  hooks/useUsers.ts         - Main state management hook
  components/
    UsersTable.tsx           - Virtualized table with TanStack Virtual
    UserRow.tsx              - Memoized row with expensive score computation
    UserDetailsModal.tsx     - Editable modal with optimistic update
    Toolbar.tsx              - Search, filter, sort controls
    LoadingState.tsx         - Loading spinner
    ErrorState.tsx           - Error state with retry
    EmptyState.tsx           - Empty results state
```

## Tech Stack

- **React 19** + Hooks
- **TypeScript**
- **Vite** (build tool)
- **@tanstack/react-virtual** (row virtualization)
- **@faker-js/faker** (data generation)
