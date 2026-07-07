# Office IT Helpdesk & Asset Management — Frontend

A production-ready, world-class dashboard frontend for the Internal Office
IT Helpdesk & Asset Management System, built with **Next.js 15 (App
Router)**, **Tailwind CSS**, **TanStack Query**, **Zustand**, **React Hook
Form**, and **Heroicons**.

This frontend is designed to work against the companion Node.js / Express /
MongoDB backend (see `NEXT_PUBLIC_API_URL` in `.env.example`).

## ✨ Highlights

- **Next.js 15 App Router** — file-based routing, route groups, server/client
  component split, edge `middleware.js` for auth gating.
- **JWT authentication** — login issues a JWT stored in a cookie; every
  request is authenticated via an Axios interceptor; 401s trigger an
  automatic, graceful redirect to `/login`.
- **Role-based access** — `Admin`, `IT Support`, `Employee`. Sidebar links,
  page content, and actions all adapt to the logged-in user's role via a
  reusable `<RoleGuard>` component.
- **A complete reusable UI kit** — Button, Input, Select, Textarea,
  FileInput, Checkbox, Modal, ConfirmDialog, Table (sortable), Pagination,
  SearchBar (debounced), FilterBar, StatusBadge, Card, Avatar, Spinner,
  EmptyState, Breadcrumb, PageHeader — all Tailwind-only, no UI library.
- **Feature-based architecture** — `src/features/<domain>` each contains its
  own `*.api.js` (Axios calls) and `use*.js` (TanStack Query hooks +
  mutations with toasts), plus any domain-specific components.
- **World-class UX details** — debounced search, URL-synced filters/pagination
  (bookmarkable, shareable), skeleton/spinner loading states, empty states,
  optimistic-feeling toasts, animated modals, accessible focus rings, fully
  responsive mobile sidebar.

## 🧱 Tech Stack

| Concern            | Library                     |
|---------------------|------------------------------|
| Framework            | Next.js 15 (App Router)      |
| Styling              | Tailwind CSS                 |
| Server state          | TanStack Query (React Query) |
| Client/UI state        | Zustand (+ persist)          |
| Forms & validation      | React Hook Form              |
| HTTP client              | Axios                        |
| Notifications             | react-hot-toast               |
| Icons                      | Heroicons                     |

No TypeScript, no Material UI / component library — everything is built
from scratch on top of Tailwind, per the project spec.

## 📁 Project Structure

```
src/
  app/
    login/page.jsx                 # Public login page
    (dashboard)/                    # Route group sharing the authenticated shell
      layout.jsx                     # ProtectedRoute + DashboardShell (sidebar/navbar)
      dashboard/page.jsx               # Admin & Employee dashboards
      employees/page.jsx                # Employee list (Admin only)
      employees/[id]/page.jsx            # Employee details
      devices/page.jsx                    # Device list
      devices/[id]/page.jsx                 # Device details + configuration + history
      devices/assign/page.jsx                 # Assign Device page
      assignments/page.jsx                     # Assignment History (Admin/IT Support)
      tickets/page.jsx                          # My Tickets / All Tickets
      tickets/[id]/page.jsx                      # Ticket details + comments
      profile/page.jsx                             # My Profile + change password
      settings/page.jsx                             # App preferences
    layout.js, providers.jsx, globals.css            # Root app shell
    not-found.jsx                                     # 404 page
  middleware.js                                        # Edge auth-gate

  components/
    ui/          # Every generic reusable component (Button, Modal, Table, ...)
    layout/      # Sidebar, Navbar, ProtectedRoute, RoleGuard, DashboardShell

  features/
    auth/            # auth.api.js, useAuth.js
    employees/        # employees.api.js, useEmployees.js, EmployeeFormModal.jsx
    devices/            # devices.api.js, useDevices.js, DeviceFormModal.jsx, ConfigurationCard.jsx
    deviceAssignments/    # deviceAssignments.api.js, useDeviceAssignments.js
    tickets/                # tickets.api.js, useTickets.js, CreateTicketModal.jsx, CommentThread.jsx
    dashboard/                # dashboard.api.js, useDashboard.js, StatCard.jsx

  store/          # authStore.js (Zustand+persist), themeStore.js
  lib/            # axios.js (instance + interceptors)
  constants/      # roles.js, enums.js, nav.js
  utils/          # formatters.js, cn.js, errorMessage.js
  hooks/          # useDebounce.js, useQueryParams.js, useDisclosure.js
```

## 🔐 Auth Flow

1. `/login` posts credentials to `POST /auth/login`.
2. On success, the JWT is stored in a (non-httpOnly, frontend-managed) cookie
   (`helpdesk_token`) and the user profile is cached in Zustand
   (persisted to `localStorage`).
3. `src/middleware.js` runs on the Edge for every request and redirects to
   `/login` if the cookie is missing — this protects all routes under the
   `(dashboard)` group without any client-side flash of protected content.
4. `<ProtectedRoute>` (used in the dashboard layout) additionally calls
   `GET /users/me` to verify the token is still valid and hydrate the store;
   an invalid/expired token redirects back to `/login`.
5. Every Axios request automatically attaches `Authorization: Bearer <token>`
   via a request interceptor; any `401` response clears the session and
   redirects to `/login` via a response interceptor.
6. `<RoleGuard roles={[...]}>` wraps role-restricted page content (e.g. the
   Employees page is Admin-only) and the sidebar (`constants/nav.js`) hides
   links the current role can't access.

## 🚀 Quick Start

See [INSTALLATION.md](./INSTALLATION.md) for full details.

```bash
npm install
cp .env.example .env.local     # point NEXT_PUBLIC_API_URL at your backend
npm run dev                     # http://localhost:3000
```

## 🔑 Demo Accounts (seeded on the backend)

| Role       | Email                | Password      |
|------------|------------------------|-----------------|
| Admin      | admin@office.com       | Password@123    |
| IT Support | support@office.com     | Password@123    |
| Employee   | carol@office.com       | Password@123    |

## 🗂️ Pages Implemented

Login · Dashboard (role-aware) · Employees (list/create/edit/delete/search/
filter) · Employee Details · Devices (list/create/edit/delete/search/filter)
· Device Details (configuration card + assignment history) · Assign Device ·
Assignment History (return action) · Tickets (My Tickets for Employees, All
Tickets for staff, create with attachment) · Ticket Details (status change,
assign, comments) · Profile (change password) · Settings · 404.

## 🎨 Design Notes

- Light-mode, professional dashboard aesthetic with a single indigo/blue
  `brand` color scale (see `tailwind.config.js`), soft shadows (`shadow-card`
  / `shadow-popover`), rounded-xl cards, and a consistent `StatusBadge` color
  mapping so the same word (e.g. "Open", "Assigned") always reads the same
  color everywhere in the app.
- All animations (`fade-in`, `scale-in`, `slide-in`) are defined as Tailwind
  keyframes — no animation library needed.
- Fonts use the OS-native system font stack (no external font fetch at build
  time — see INSTALLATION.md if you'd like to switch to `next/font/google`
  with `Inter`).

## 📄 License

MIT — free to use and adapt for your own internal tooling.
