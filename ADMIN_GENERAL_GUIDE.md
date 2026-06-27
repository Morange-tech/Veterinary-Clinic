# Admin General Guide — Veterinary Clinic System

> **Audience:** All team members — frontend, backend, tech lead.
> This document covers every admin page, its purpose, location, improvements made, and the full workflow of the Admin Dashboard.

---

## 1. Overview

The **Admin Dashboard** is the central control panel for the system super-administrator. It provides visibility and control over:

- All registered veterinary clinics
- All clinic managers and their permissions
- All products sold across clinics
- System-wide appointments and orders (read-only monitoring)
- Downloadable reports per clinic
- Global system statistics

The admin has the **highest level of access** in the system — above clinic managers and clients.

---

## 2. Admin Route Map

| Route | Page | Description |
|---|---|---|
| `/admin-dashboard` | Admin Dashboard | Main overview — stats, charts, quick actions |
| `/admin/clinics` | Clinics Management | List, add, edit, activate/deactivate clinics |
| `/admin/clinics/:id` | Clinic Detail | Full detail panel for a single clinic |
| `/admin/users` | Managers | List, add managers, view last online |
| `/admin/products` | Products | Browse and add products across all clinics |
| `/admin/appointments` | Appointments Monitoring | Read-only view of all appointments |
| `/admin/orders` | Orders Monitoring | Read-only view of all orders |
| `/admin/reports` | Reports | Generate and download PDF reports per clinic |
| `/admin/settings` | Settings | Control privilege levels for each manager |

---

## 3. Page-by-Page Breakdown

---

### 3.1 Admin Dashboard — `/admin-dashboard`

**File:** `frontend/src/pages/admin/AdminDashboard.jsx`

**Purpose:** The home page after the admin logs in. Gives a bird's eye view of the entire system.

**What it shows:**
- **6 Stat Cards** — Vet Centers, Managers, Users, Appointments, Orders, Revenue (with growth trend indicators)
- **Quick Actions section** — Shortcut buttons to Add Center, Add Manager, Add Product, View Reports
- **Appointments Trend Chart** — Line chart showing appointment volume over time
- **Appointments by Center** — Pie/donut chart showing which clinic handles the most appointments
- **Recent Appointments Table** — AG Grid table of latest appointments, full page width
- **Recent Orders Table** — AG Grid table of latest orders, full page width, stacked below appointments

**Improvements made:**
- Replaced the old flat layout with `space-y-6` for consistent vertical rhythm
- Quick Actions moved **above the charts** — most important actions are immediately visible on load
- Charts restructured to a **5-column asymmetric grid** (`lg:col-span-3` + `lg:col-span-2`) for better visual balance
- Stat card titles shortened to avoid overflow on smaller screens
- Full responsiveness: 2 columns on mobile → 3 on tablet → 6 on desktop
- Revenue icon changed from `ShoppingCart` to `DollarSign` for correct semantic meaning
- **Both dashboard tables migrated from plain HTML `<table>` to AG Grid** using the shared `clinicTheme` — sortable columns, color-coded status badges, consistent styling with all other admin tables
- **Tables layout changed from side-by-side (`lg:grid-cols-2`) to stacked full-width (`flex-col`)** — all columns (ID, Client/Customer, Center, Date & Time, Amount, Status) are fully visible without horizontal scrolling
- **Column drag-to-reorder enabled** on both tables (`suppressMovable` removed) — standard AG Grid behavior restored
- "View all" buttons navigate to `/admin/appointments` and `/admin/orders` respectively

**Dependencies:**
- `StatCard`, `AppointmentsChart`, `AppointmentsByCenter`, `RecentAppointmentsTable`, `RecentOrders`, `QuickActions`, `DateRangePicker`

---

### 3.2 Clinics Management — `/admin/clinics`

**File:** `frontend/src/pages/admin/ClinicsManagement.jsx`

**Purpose:** The admin's primary tool for managing veterinary centers registered in the system.

**What it shows:**
- **Page header** with total/active/inactive stat badges
- **AG Grid table** (`ClinicsTable`) listing all clinics with: name, city, manager, status, created date, action buttons (View, Edit, Toggle Status)
- **Edit Clinic Modal** — edit existing clinic data
- **Add Clinic Modal** *(new)* — register a brand new clinic

**Add Clinic Modal features:**
- Fields: name, address, city, manager, contact, email, opening/closing time, appointment duration, description
- All required fields validated before submission (red border + error message inline)
- Full-screen **loading overlay** on the modal during submission to prevent double-clicks or bad requests
- On success: new clinic immediately appears at the top of the table (optimistic update)
- Accessible via the **"Add Clinic"** button on the page header
- Also opens automatically when navigated to with `?action=add` (used by Quick Actions)

**Importance:**
Clinics are the core entity of the system. Every manager, product, appointment, and order belongs to a clinic. The admin must be able to register new clinics when the business expands to new cities.

---

### 3.3 Clinic Detail — `/admin/clinics/:id`

**File:** `frontend/src/pages/admin/AdminClinicDetails.jsx`

**Purpose:** Deep-dive view of a single clinic's data.

**What it shows:**
- Clinic identity (name, logo, status, city, contact)
- Operating hours and appointment duration
- Activity panels: total appointments, products, orders, clients, revenue
- Recent appointments, products, and orders for that clinic in panel form

**Importance:**
Allows the admin to investigate the performance or issues of a specific clinic before making decisions (e.g., deactivating it).

---

### 3.4 Managers — `/admin/users`

**File:** `frontend/src/pages/admin/UserManagement.jsx`

**Purpose:** Manage the people who run each clinic.

**What it shows:**
- **AG Grid table** with avatar, name, email, phone, clinic, role, last online time, online/offline status badge
- **Search bar** — filter by name, email, or clinic
- **Summary info cards** — total managers, clinics covered, online today, active emails
- **Add Manager Modal** *(new)* — register a new manager

**Add Manager Modal features:**
- Fields: full name, email, phone, assigned clinic (dropdown), role
- Email and phone format validated
- Loading overlay prevents duplicate submissions
- New manager prepended to the table on success

**Last Online logic:**
The table shows how long ago each manager was last online (e.g. "2 hours ago", "Yesterday", "3 days ago") using a relative time formatter. The badge shows **Online** (green) if last seen within 5 minutes.

**Importance:**
Managers are the operators of each clinic. Without them assigned, a clinic cannot function. The admin must be able to create their accounts and later adjust their permissions via the Settings page.

---

### 3.5 Products — `/admin/products`

**File:** `frontend/src/pages/admin/Products.jsx`

**Purpose:** System-wide view of all products sold across all clinics.

**What it shows:**
- **Grid/List toggle** — switch between e-commerce card grid and AG Grid table
- **Search** — by product name, company, or clinic
- **Category filter pills** — Food, Medication, Toys, Accessories, Hygiene, Supplements, Behavior
- **Product Cards** — image, company, name, price (FCFA), stock count, clinic name
- **Add Product Modal** *(new)* — add a product to a clinic's inventory

**Add Product Modal features:**
- Fields: name, company, category (dropdown), price (FCFA), stock quantity, clinic (dropdown), image URL (optional)
- Price and stock numerically validated
- Auto-generates a placeholder image if no URL provided
- Loading overlay during submission

**Importance:**
The admin oversees what products each clinic sells. This is important for inventory awareness, pricing consistency, and business reporting.

---

### 3.6 Appointments Monitoring — `/admin/appointments`

**File:** `frontend/src/pages/admin/AppointmentsMonitoring.jsx`

**Purpose:** Full read-only monitoring of all appointments across every clinic. Reachable from the sidebar or via "View all" on the dashboard Recent Appointments table.

**What it shows:**
- **6 stat cards** — Total, Scheduled, Confirmed, Pending, Completed, Cancelled counts
- **Search bar** — filter by appointment ID, client name, pet name, or clinic
- **Status filter pills** — All / Scheduled / Confirmed / Pending / Completed / Cancelled
- **View toggle** — Grid (cards) or List (AG Grid table) — same toggle pattern as Products page
- **Grid view** — Appointment cards showing: ID badge, status badge, client avatar + name, pet name, clinic, date, time
- **List view** — AG Grid table with `clinicTheme`: ID, Client, Pet, Center, Date, Time, Status columns; sortable, resizable, column drag-to-reorder, pagination (10/20/50 per page)

**UX design decisions:**
- Toolbar layout: **Row 1** = search bar (left) + grid/list toggle (right end). **Row 2** = filter pills below — clean separation of search vs. filter vs. view
- AG Grid uses `domLayout="autoHeight"` — no vertical scrollbar, table expands to fit all visible rows
- All columns have balanced `flex` ratios and `minWidth` so every column is fully visible without horizontal scrolling

**Importance:**
Allows the admin to monitor scheduling across all clinics, spot overbooked centers, track appointment statuses, and investigate specific client appointments — all without logging into each clinic's account.

---

### 3.7 Orders Monitoring — `/admin/orders`

**File:** `frontend/src/pages/admin/OrdersMonitoring.jsx`

**Purpose:** Full read-only monitoring of all orders placed across every clinic. Reachable from the sidebar or via "View all" on the dashboard Recent Orders table.

**What it shows:**
- **6 stat cards** — Total Orders, Completed, Processing, Pending, Cancelled, and **Revenue (FCFA from completed orders only)**
- **Search bar** — filter by order ID, customer name, or clinic
- **Status filter pills** — All / Completed / Processing / Pending / Cancelled
- **View toggle** — Grid (cards) or List (AG Grid table)
- **Grid view** — Order cards showing: ID badge, status badge, customer avatar + name, amount in FCFA (large bold teal), clinic, date
- **List view** — AG Grid table with `clinicTheme`: ID, Customer, Center, Amount (formatted FCFA), Status, Date columns; sortable, resizable, column drag-to-reorder, pagination (10/20/50 per page)

**UX design decisions:**
- Toolbar layout: **Row 1** = search bar (left) + grid/list toggle (right end). **Row 2** = filter pills below
- Amount stored as integer (`85000`), formatted at display time as `85,000 FCFA` via AG Grid `valueFormatter`
- AG Grid uses `domLayout="autoHeight"` — no vertical scrollbar, no fixed height container needed
- Revenue stat card only counts `Completed` orders, not Processing or Pending — gives accurate financial picture

**Importance:**
Gives the admin real-time financial visibility — who is buying, from which clinic, order statuses, and total revenue generated from completed sales across the entire network.

---

### 3.8 Reports — `/admin/reports`

**File:** `frontend/src/pages/admin/Reports.jsx`

**Purpose:** Allow the admin to generate and download PDF reports for any clinic.

**What it shows:**
- Left panel: clinic list (click to select) — scrollbar removed, all clinics display naturally
- Right panel: Report type cards (Activity Summary, Financial Report, Appointments Report, Products Report)
- **Clinic preview card** — shows clinic name, city, manager, creation date with a teal gradient banner
- **Download button** — simulates PDF generation (Blob download); will call `POST /admin/reports/generate` from backend
- **Available Reports** panel — quick-select last 3 clinics with Activity Summary pre-selected

**UX fix applied:**
- Removed `max-h-[600px] overflow-y-auto` from the clinic list — no more vertical scrollbar on the Select Clinic panel

**Importance:**
Business intelligence and compliance. The tech lead or director can request a financial or activity report for any clinic at any time without needing to query the database manually.

---

### 3.9 Settings — `/admin/settings`

**File:** `frontend/src/pages/admin/Settings.jsx`

**Purpose:** Control what each manager is allowed to do inside their clinic dashboard.

**What it shows:**
- Left panel: list of managers (click to select)
- Right panel: privilege toggles for the selected manager
  - View Reports
  - Manage Products
  - Manage Orders
  - Manage Appointments
  - Manage Veterinarians
  - Manage Clients
- **Save button** — persists changes

**Importance:**
Security and access control. Not every manager should have access to everything. A junior manager might only manage appointments, while a senior one can access reports and finances. The admin sets this per person.

---

## 4. Shared Components & Architecture

### Sidebar — `Sidebar.jsx`

**File:** `frontend/src/components/dashboard/admin/Sidebar.jsx`

**UX fix applied:**
- Removed `overflow-y-auto` from both the desktop and mobile `<nav>` elements — the sidebar navigation no longer shows a vertical scrollbar; items flow naturally within the sidebar height.

---

### AG Grid Theme — `clinicTheme.js`

**File:** `frontend/src/components/admin/clinics/clinicTheme.js`

All AG Grid tables in the admin use a single shared theme:

| Property | Value |
|---|---|
| Header background | `#99C5A6` (sage green) |
| Header text | White, bold, IBM Plex Sans |
| Accent color | `#17AE86` (teal) |
| Odd row background | `#EFFAF2` (mint) |
| Row hover | `#d1fae5` |
| Selected row | `#a7f3d0` |
| Font | Roboto, 13px |

**Why one theme:** Consistency across all tables. Any color change is made in one file and propagates everywhere.

---

### AG Grid Panel — `AgGridPanel.jsx`

**File:** `frontend/src/components/admin/clinics/AgGridPanel.jsx`

A reusable wrapper component used by: Clinics table, Managers table, Products list view, Settings manager list.

Props: `columnDefs`, `rowData`, `height`, `className`

---

### Quick Actions — `QuickActions.jsx`

**File:** `frontend/src/components/dashboard/admin/QuickActions.jsx`

Four shortcut buttons on the dashboard. Each navigates to the correct page **and automatically opens the Add modal** using `?action=add` URL parameter:

| Button | Navigates to | Opens |
|---|---|---|
| Add Center | `/admin/clinics?action=add` | Add Clinic Modal |
| Add Manager | `/admin/users?action=add` | Add Manager Modal |
| Add Product | `/admin/products?action=add` | Add Product Modal |
| View Reports | `/admin/reports` | Reports page |

---

## 5. Modal Design System

All three Add modals follow the same UX pattern:

```
┌─────────────────────────────────────┐
│ [Icon]  Title        [✕ close]      │  ← Fixed header
├─────────────────────────────────────┤
│                                     │
│   [scrollable form fields]          │  ← Scrollable body
│                                     │
│   [Cancel]  [Register / Add]        │  ← Sticky footer
└─────────────────────────────────────┘

On submit → loading overlay covers the entire modal:
┌─────────────────────────────────────┐
│                                     │
│         ◌ Registering...            │  ← Spinner + message
│                                     │
└─────────────────────────────────────┘
```

**Rules:**
- Close button and backdrop click are **disabled** during submission
- Inline field errors appear below each invalid field (red border + red text)
- Form resets to empty state after successful submission

---

## 6. Admin Workflow

```
Admin Login (/admin-login)
        │
        ▼
Admin Dashboard (/admin-dashboard)
        │
        ├─── [View Stats] ─────────────────────────── stays on dashboard
        │
        ├─── [Quick Action: Add Center] ──────────────► /admin/clinics?action=add
        │                                                   → AddClinicModal opens
        │                                                   → Fill form → Register
        │                                                   → Clinic appears in table
        │
        ├─── [Quick Action: Add Manager] ─────────────► /admin/users?action=add
        │                                                   → AddManagerModal opens
        │                                                   → Fill form → Register
        │                                                   → Manager appears in table
        │
        ├─── [Quick Action: Add Product] ─────────────► /admin/products?action=add
        │                                                   → AddProductModal opens
        │                                                   → Fill form → Add
        │                                                   → Product appears in grid
        │
        ├─── [Quick Action: View Reports] ────────────► /admin/reports
        │                                                   → Select clinic + type
        │                                                   → Download PDF
        │
        ├─── [Sidebar: Clinics] ──────────────────────► /admin/clinics
        │       │
        │       ├─ View button ──────────────────────► /admin/clinics/:id (Detail)
        │       ├─ Edit button ──────────────────────► ClinicEditModal (inline)
        │       └─ Toggle Status ───────────────────► Active ↔ Inactive (inline)
        │
        ├─── [Sidebar: Managers] ─────────────────────► /admin/users
        │       └─ Search, view last online, add new
        │
        ├─── [Sidebar: Products] ─────────────────────► /admin/products
        │       └─ Grid/List view, filter, add new
        │
        ├─── [Sidebar: Appointments] ─────────────────► /admin/appointments
        │       └─ Search + filter by status + Grid/List view toggle
        │           Grid: appointment cards (client, pet, center, time, status)
        │           List: AG Grid sortable table with pagination
        │
        ├─── [Sidebar: Orders] ───────────────────────► /admin/orders
        │       └─ Search + filter by status + Grid/List view toggle
        │           Grid: order cards (customer, amount FCFA, center, date, status)
        │           List: AG Grid sortable table with FCFA formatter + pagination
        │
        ├─── [Sidebar: Reports] ──────────────────────► /admin/reports
        │
        └─── [Sidebar: Settings] ─────────────────────► /admin/settings
                └─ Select manager → toggle privileges → Save
```

---

## 7. Tech Stack Used

| Technology | Role |
|---|---|
| **React 19** | UI framework |
| **React Router DOM v7** | Client-side routing + URL state (`?action=add`) |
| **Tailwind CSS v4** | Styling and responsive layout |
| **AG Grid v36** | All data tables (custom themed) |
| **Recharts** | Dashboard charts (line, pie) |
| **Lucide React** | All icons |
| **Axios** | HTTP client (via `apiClient.js`) |

---

## 8. File Structure (Admin-Specific)

```
frontend/src/
├── pages/admin/
│   ├── AdminDashboard.jsx          ← /admin-dashboard
│   ├── ClinicsManagement.jsx       ← /admin/clinics
│   ├── AdminClinicDetails.jsx      ← /admin/clinics/:id
│   ├── UserManagement.jsx          ← /admin/users
│   ├── Products.jsx                ← /admin/products
│   ├── AppointmentsMonitoring.jsx  ← /admin/appointments ✨ FULLY BUILT
│   ├── OrdersMonitoring.jsx        ← /admin/orders ✨ FULLY BUILT
│   ├── Reports.jsx                 ← /admin/reports
│   └── Settings.jsx                ← /admin/settings
│
├── components/
│   ├── admin/
│   │   ├── clinics/
│   │   │   ├── clinicTheme.js       ← Shared AG Grid theme
│   │   │   ├── AgGridPanel.jsx      ← Reusable AG Grid wrapper
│   │   │   ├── ClinicsTable.jsx     ← Full clinics AG Grid table
│   │   │   ├── ClinicEditModal.jsx  ← Edit existing clinic
│   │   │   └── AddClinicModal.jsx   ← Register new clinic ✨ NEW
│   │   ├── managers/
│   │   │   └── AddManagerModal.jsx  ← Register new manager ✨ NEW
│   │   └── products/
│   │       └── AddProductModal.jsx  ← Add new product ✨ NEW
│   │
│   └── dashboard/admin/
│       ├── DashboardLayout.jsx      ← Admin shell (sidebar + topbar)
│       ├── Sidebar.jsx              ← Left navigation
│       ├── TopBar.jsx               ← Top header bar
│       ├── StatCard.jsx             ← KPI card component
│       ├── QuickActions.jsx         ← Dashboard shortcut buttons ✨ UPDATED
│       ├── AppointmentsChart.jsx    ← Line chart
│       ├── AppointmentsByCenter.jsx ← Pie chart
│       ├── RecentAppointmentsTable.jsx  ← AG Grid ✨ REBUILT
│       ├── RecentOrders.jsx             ← AG Grid ✨ REBUILT
│       └── DateRangePicker.jsx
│
└── api/admin/
    ├── clinicApi.js      ← Clinic CRUD (mock → real)
    ├── managersApi.js    ← Manager CRUD (mock → real)
    ├── productsApi.js    ← Product CRUD (mock → real)
    ├── reportsApi.js     ← Report generation (mock → real)
    └── settingsApi.js    ← Privilege management (mock → real)
```

---

## 9. Key Design Decisions & Why

| Decision | Reason |
|---|---|
| URL `?action=add` to trigger modals from the dashboard | Avoids complex global state or context; any component can trigger a modal on any page with just a `navigate()` call |
| Loading overlay on the modal (not just a disabled button) | Prevents the user from clicking the background or closing during a real API call — avoids partial submissions |
| Inline field validation (not just on submit) | Fields clear their own error as the user types, giving immediate feedback |
| Single shared `clinicTheme.js` for AG Grid | One source of truth for all table styling — change once, applies everywhere |
| Mock API layer with commented-out real calls | Team can build and test UI without waiting for the backend; switching to real API is just uncommenting |
| Optimistic updates (new row added to state immediately) | Instant feedback to admin — no need to reload the page after adding a clinic/manager/product |
| Dashboard tables stacked full-width instead of side-by-side | All columns visible without scrolling — ID, client/customer, center, amount, status, date all fit on screen |
| `domLayout="autoHeight"` on monitoring page AG Grids | Table grows to fit its rows exactly — no vertical scrollbar, no wasted whitespace, no clipped content |
| Toolbar split into two rows (search+toggle / filter pills) | Clear visual hierarchy: search on top right with view toggle, filters below — avoids horizontal overflow on all screen sizes |
| `suppressMovable` removed from dashboard tables | Users can drag-reorder AG Grid columns as expected — restores standard grid UX |
| No scrollbar on sidebar nav | Sidebar has exactly 11 items which fit without scrolling; removing `overflow-y-auto` avoids an unwanted scrollbar appearing on medium-height viewports |
