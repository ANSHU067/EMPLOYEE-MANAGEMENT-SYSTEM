# Employee Management System (EMS 2.0)

A full-featured React + Vite project for managing employees, tasks, and workflow states with role-based access (Admin and Employee).

## 🚀 Project Overview

- `Admin` can create tasks and assign them to employees.
- `Employee` can accept new tasks, mark them completed or failed.
- Data persists in browser `localStorage` with seed data on first use.
- Simple role-based login:
  - `admin@gmail.com` / `123`
  - employee users seeded in `src/utils/Localstorage.jsx` (all with password `123`)

## 🧩 Features

### Authentication
- Role selector in login: Employee / Admin.
- Credential matching by email/password.
- Admin login is exclusive; prevents admin credentials for employee role with guidance.
- Session persistence via `localStorage.loggedInUser`.

### Admin Dashboard
- View all employees with task summary counters:
  - New tasks
  - Active tasks
  - Completed tasks
  - Failed tasks
- Create and assign tasks to a selected employee.
- Task assignments update counters and data store in real-time.
- Employee detail panels with task lists broken down by status.

### Employee Dashboard
- Overview of own task counters and current task board.
- Task cards by state:
  - New → Accept
  - Active → Complete / Fail
  - Completed → locked state
  - Failed → locked state
- Per-task UI transitions and `localStorage` updates in place.

### State & Storage
- Uses `AuthContext` (`src/context/AuthContext.jsx`) for global employee data.
- `src/utils/Localstorage.jsx` provides:
  - `getLocalStorage()` - seeds defaults if missing or version mismatch.
  - `setLocalStorage()` - writes initial seed data.
  - `updateLocalStorage()` - writes updated employees after operations.

## 🛠 Technology Stack

- React 18+ (Functional components, hooks)
- Vite (fast development build)
- Tailwind-like CSS utility classes (no separate CSS framework dependency in repo)
- Browser `localStorage` for persistence
- `npm` / `yarn` package manager

## 🧭 App Structure

- `src/App.jsx` - main routing between Login, AdminDashboard, EmployeeDashboard.
- `src/context/Authprovider.jsx` - holds `userData` state from localStorage and context provider.
- `src/components/auth/Login.jsx` - login form.
- `src/components/Dashboard/AdminDashboard.jsx` + `AdminEmployeeOverview.jsx` - admin interface.
- `src/components/Dashboard/EmployeDashboard.jsx` - employee interface.
- `src/components/Other/CreateTask.jsx` - task creation form.
- `src/components/Other/Header.jsx` - global header with logout.
- `src/components/TaskList/*` - task card flows (new/active/completed/failed).

## ▶️ Local Setup

1. Clone repo
2. `cd "EMS 2.0"`
3. Install dependencies: `npm install`
4. Start dev server: `npm run dev`
5. Open printed local URL (usually `http://localhost:5173`)

## 🧪 Usage

1. Open app in browser.
2. On login, choose role:
   - **Admin** for task creation and employee overview.
   - **Employee** for personal task board.
3. Admin can create tasks, assign to employees, and inspect per-status tasks.
4. Employee can accept tasks from New → Active, and then complete/fail them.
5. Logout from any dashboard via the button in the top-right.

## 📌 Seed Data

In `src/utils/Localstorage.jsx`:
- 5 employees (`Arjun`, `Sneha`, `Ravi`, `Priya`, `Karan`) each with initial tasks/counters
- 1 admin (`admin@gmail.com`, password `123`)
- `SEED_VERSION` to reset storage on updates.

## 🔧 Production Build

- Build: `npm run build`
- Preview: `npm run preview`

## 🛠️ Notes & improvements

- Add backend API for persistent user/task storage instead of localStorage.
- Add role-based route protection (React Router) and validation.
- Add unit tests with Jest/React Testing Library.
- Add task edit/delete flows and filters.

