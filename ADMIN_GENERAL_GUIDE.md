# Admin General Guide — Veterinary Clinic System

> **Audience:** All team members — frontend, backend, tech lead.
> This document covers every admin page, its purpose, location, improvements made, and the full workflow of the Admin Dashboard.

---

## 1. Overview

The **Admin Dashboard** is the central control panel for the system super-administrator. It provides visibility and control over:

- All registered veterinary clinics
- All clinic managers and their permissions
- All veterinarians across all clinics
- All products sold across clinics
- System-wide appointments and orders (read-only monitoring)
- All client and clinic feedback/reviews
- Downloadable reports per clinic
- Global system statistics
- Admin's own profile and account settings

The admin has the **highest level of access** in the system — above clinic managers and clients.

---

## 2. Admin Route Map

| Route | Page | Description |
|---|---|---|
| `/admin-dashboard` | Admin Dashboard | Main overview — stats, charts, quick actions |
| `/admin/clinics` | Clinics Management | List, add, edit, activate/deactivate clinics |
| `/admin/clinics/:id` | Clinic Detail | Full detail panel for a single clinic |
| `/admin/users` | Managers | List, add, edit, deactivate managers |
| `/admin/veterinarians` | Veterinarians Monitoring | All vets across all clinics — grid/list, filter by clinic & availability |
| `/admin/products` | Products | Browse and add products across all clinics |
| `/admin/appointments` | Appointments Monitoring | Monitor and edit all appointments |
| `/admin/orders` | Orders Monitoring | Monitor and edit all orders |
| `/admin/reviews` | Reviews & Feedback | All client and clinic reviews and suggestions |
| `/admin/reports` | Reports | Generate and download PDF reports per clinic |
| `/admin/settings` | Settings | Admin profile management + manager privilege control |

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
- **Action column** — pencil icon (edit) + trash icon (deactivate) per row
- **Search bar** — filter by name, email, or clinic
- **Summary info cards** — total managers, clinics covered, online today, active emails
- **Add Manager Modal** *(new)* — register a new manager

**Add Manager Modal features:**
- Fields: full name, email, phone, assigned clinic (dropdown), role (locked to "Manager" — read-only field)
- Email and phone format validated
- Loading overlay prevents duplicate submissions
- New manager prepended to the table on success

**Edit Manager Modal:**
- Pre-fills all fields from selected row
- Confirm dialog before saving changes
- Saves directly to local state (mock); real API: `PUT /admin/managers/:id`

**Deactivation logic:**
- Clicking the trash icon opens a confirmation dialog
- On confirm: manager's `managerStatus` is set to `"Inactive"`, `endedAt` is stamped with today's date
- The row moves to the **bottom** of the table (active managers always appear first)
- Row renders with reduced opacity and a red "Inactive" badge to distinguish it visually

**Last Online logic:**
The table shows how long ago each manager was last online (e.g. "2 hours ago", "Yesterday", "3 days ago") using a relative time formatter. The badge shows **Online** (green) if last seen within 5 minutes.

**Importance:**
Managers are the operators of each clinic. Without them assigned, a clinic cannot function. The admin must be able to create, edit, and deactivate their accounts and later adjust their permissions via the Settings page.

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

### 3.6 Veterinarians Monitoring — `/admin/veterinarians`

**File:** `frontend/src/pages/admin/VeterinariansMonitoring.jsx`

**Purpose:** Admin-wide view of every veterinarian registered across all clinics in the system. The clinic-level view (`/clinic/veterinarians`) only shows vets for one clinic; this page shows them all.

**What it shows:**
- **5 stat cards** — Total Vets, Available, Unavailable, Clinics Covered, Average Rating
- **Search bar** — filter by name, specialty, or clinic
- **Clinic filter pills** — All Clinics + one pill per clinic (dynamically generated from data)
- **Availability filter pills** — All / Available / Unavailable (separated from clinic pills by a divider)
- **Grid/List view toggle** — same pattern as Products and Appointments pages
- **Grid view** — `VetCard` components: profile photo / initials avatar, availability badge, specialty (teal chip), clinic name (blue chip), years experience, phone, star rating
- **List view** — AG Grid table with `clinicTheme`: avatar+name column, specialty, clinic, experience, phone, star rating cell renderer, availability badge; `domLayout="autoHeight"`, pagination 10/20/50

**Mock data:** 14 veterinarians across 7 clinics (2 per clinic: Douala Akwa, Bonanjo, Yaoundé Centre, Bafoussam, Limbe, Bamenda, Bonabert). Fields: `id`, `first_name`, `last_name`, `specialty`, `years_experience`, `phone`, `rating`, `availability`, `clinic`, `image_url`, `bio`.

**Importance:**
The admin can audit the medical staff available across the network, identify clinics with no available vets, and monitor rating distributions — all from a single view without logging into each clinic.

---

### 3.7 Appointments Monitoring — `/admin/appointments`

**File:** `frontend/src/pages/admin/AppointmentsMonitoring.jsx`

**Purpose:** Full monitoring of all appointments across every clinic with edit capability. Reachable from the sidebar or via "View all" on the dashboard Recent Appointments table.

**What it shows:**
- **3 stat cards** — Total, Scheduled, Pending, Cancelled counts
- **Search bar** — filter by appointment ID, client name, pet name, or clinic
- **Status filter pills** — All / Scheduled / Pending / Cancelled
- **View toggle** — Grid (cards) or List (AG Grid table) — same toggle pattern as Products page
- **Grid view** — Appointment cards showing: ID badge, status badge, client avatar + name, pet name, clinic, date, time, edit button
- **List view** — AG Grid table with `clinicTheme`: ID, Client, Pet, Center, Date, Time, Status, **Action** columns; sortable, resizable, column drag-to-reorder, pagination (10/20/50 per page)
- **Action column** — pencil icon per row opens `EditAppointmentModal`
- **Edit modal** — update status, date, time for any appointment; confirm dialog before saving; changes persist to local state
- **Confirm dialog** — "Are you sure?" step before any edit is applied

**UX design decisions:**
- Toolbar layout: **Row 1** = search bar (left) + grid/list toggle (right end). **Row 2** = filter pills below — clean separation of search vs. filter vs. view
- AG Grid uses `domLayout="autoHeight"` — no vertical scrollbar, table expands to fit all visible rows
- All columns have balanced `flex` ratios and `minWidth` so every column is fully visible without horizontal scrolling

**Importance:**
Allows the admin to monitor scheduling across all clinics, spot overbooked centers, track appointment statuses, and investigate specific client appointments — all without logging into each clinic's account.

---

### 3.8 Orders Monitoring — `/admin/orders`

**File:** `frontend/src/pages/admin/OrdersMonitoring.jsx`

**Purpose:** Full monitoring of all orders placed across every clinic with edit capability. Reachable from the sidebar or via "View all" on the dashboard Recent Orders table.

**What it shows:**
- **6 stat cards** — Total Orders, Completed, Processing, Pending, Cancelled, and **Revenue (FCFA from completed orders only)**
- **Search bar** — filter by order ID, customer name, or clinic
- **Status filter pills** — All / Completed / Processing / Pending / Cancelled
- **View toggle** — Grid (cards) or List (AG Grid table)
- **Grid view** — Order cards showing: ID badge, status badge, customer avatar + name, amount in FCFA (large bold teal), clinic, date, edit button
- **List view** — AG Grid table with `clinicTheme`: ID, Customer, Center, Amount (formatted FCFA), Status, Date, **Action** columns; sortable, resizable, column drag-to-reorder, pagination (10/20/50 per page)
- **Action column** — pencil icon per row opens `EditOrderModal`
- **Edit modal** — update status and amount for any order; confirm dialog before saving; changes persist to local state

**UX design decisions:**
- Toolbar layout: **Row 1** = search bar (left) + grid/list toggle (right end). **Row 2** = filter pills below
- Amount stored as integer (`85000`), formatted at display time as `85,000 FCFA` via AG Grid `valueFormatter`
- AG Grid uses `domLayout="autoHeight"` — no vertical scrollbar, no fixed height container needed
- Revenue stat card only counts `Completed` orders, not Processing or Pending — gives accurate financial picture

**Importance:**
Gives the admin real-time financial visibility — who is buying, from which clinic, order statuses, and total revenue generated from completed sales across the entire network.

---

### 3.9 Reviews & Feedback — `/admin/reviews`

**File:** `frontend/src/pages/admin/ReviewsMonitoring.jsx`

**Purpose:** Centralized view of all feedback left by clients and clinic managers about the platform, so the admin can continuously improve the system and identify problems.

**What it shows:**
- **5 stat cards** — Total Reviews, Average Rating (out of 5), Issues Raised, Suggestions, Flagged (needing attention)
- **Search bar** — search by author name, clinic name, review title, or any keyword in the comment body
- **Type filter pills** — All / Clients / Clinics (distinguishes end-user feedback from operator feedback)
- **Category filter pills** — All / Platform / Clinic / Issue / Suggestion
- **Stars filter pills** — All / ★ / ★★ / ★★★ / ★★★★ / ★★★★★
- **Status filter pills** — All / Published / Pending / Flagged
- **Results count** with inline warning badge when flagged reviews are in the current filter view
- **Review cards grid** — responsive 1/2/3 columns on sm/lg/xl

**Review card anatomy:**
- Reviewer avatar (initials): teal background for clients, blue for clinic managers
- Author name, date, and clinic
- Category badge (color-coded) + Status badge
- Star rating row
- Bold review title
- Full comment text
- Footer: reviewer type icon + helpful/not-helpful thumbs counts
- **Flagged reviews** get a red border to stand out immediately

**Mock data:** 16 reviews — 10 from clients, 6 from clinic managers. Categories: platform feedback, clinic experience, reported issues, feature suggestions. All in French (real user language for this market).

**Review statuses:**
| Status | Meaning |
|---|---|
| `published` | Visible, no action needed |
| `pending` | Awaiting admin moderation |
| `flagged` | Requires immediate attention — bug report or complaint |

**Importance:**
This page is the admin's feedback loop. Issues like bugs, delivery failures, and UI complaints are visible here before they escalate. Suggestions inform the product roadmap. Clinic manager feedback helps evaluate platform adoption.

---

### 3.10 Reports — `/admin/reports`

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

### 3.11 Settings — `/admin/settings`

**File:** `frontend/src/pages/admin/Settings.jsx`

**Purpose:** Two-in-one page: the admin's own profile management **and** the manager privilege control panel. Accessed via the sidebar or by clicking **Account Settings** in the TopBar dropdown.

**Tabs:**

#### My Profile tab
Composed of three sub-components imported into `Settings.jsx`:

| Component | File | What it manages |
|---|---|---|
| `AdminMetaCard` | `components/admin/settings/AdminMetaCard.jsx` | Avatar upload, name, role, email display + **Change Password modal** |
| `AdminInfosCard` | `components/admin/settings/AdminInfosCard.jsx` | First name, last name, email, role — editable via modal |
| `AdminAddressCard` | `components/admin/settings/AdminAddressCard.jsx` | Country, city, phone 1, phone 2, website, position — editable via modal |

**AdminMetaCard features:**
- Inline camera button overlays the avatar — click to upload a new profile photo (local `objectURL` preview immediately)
- **Change Password modal**: new password + confirm fields, show/hide toggles, 8-character minimum, simulated async save with spinner → success → auto-close

**AdminInfosCard / AdminAddressCard features:**
- Pencil button opens an edit modal pre-filled with current values
- Simulated async save (800ms) → green success message → auto-close
- `onSave` callback updates `adminData` state in `Settings.jsx` so all three cards stay in sync

#### Permissions tab
- Left panel: list of managers (click to select)
- Right panel: privilege toggles for the selected manager
  - View Reports
  - Manage Products
  - Manage Orders
  - Manage Appointments
  - Manage Veterinarians
  - Manage Clients
- **Save button** — persists changes
- Loading and error states for the manager list

**Tab switcher UI:** Pill-style segmented control (`bg-slate-100` container, `bg-white` active pill with shadow).

**Mock admin data (`MOCK_ADMIN`):**
```js
{
  firstName: "System", lastName: "Administrator",
  email: "admin@vetcare.cm", role: "System Administrator",
  phone: "+237 699 000 001", city: "Douala", country: "Cameroon",
  website: "https://vetcare.cm", position: "System Administrator"
}
```

**Importance:**
The admin now has a proper profile page — not just a privilege manager. This matches standard SaaS patterns where the settings page is the admin's personal account hub.

---

## 4. Shared Components & Architecture

### Sidebar — `Sidebar.jsx`

**File:** `frontend/src/components/dashboard/admin/Sidebar.jsx`

**UX fix applied:**
- Removed `overflow-y-auto` from both the desktop and mobile `<nav>` elements — the sidebar navigation no longer shows a vertical scrollbar; items flow naturally within the sidebar height.

**Active routes (all 10 sidebar links now wired):**
| Label | Path |
|---|---|
| Dashboard | `/admin-dashboard` |
| Veterinary Centers | `/admin/clinics` |
| Managers | `/admin/users` |
| Veterinarians | `/admin/veterinarians` |
| Appointments | `/admin/appointments` |
| Products | `/admin/products` |
| Orders | `/admin/orders` |
| Reviews | `/admin/reviews` |
| Reports | `/admin/reports` |
| Settings | `/admin/settings` |

---

### TopBar — `TopBar.jsx`

**File:** `frontend/src/components/dashboard/admin/TopBar.jsx`

**New: Admin Profile Dropdown**
The static profile button has been replaced with a fully interactive dropdown:
- Clicking the avatar / name button toggles the dropdown open/closed
- Chevron rotates 180° when open
- Clicking **outside** the dropdown closes it (`mousedown` document listener)
- Dropdown content:
  - Admin avatar (initials `AD`) + full name + email at the top
  - **Account Settings** button → navigates to `/admin/settings`
  - **Sign Out** button → navigates to `/admin-login`
- Both buttons close the dropdown before navigating
- Admin identity data (`ADMIN` constant) is currently hardcoded in `TopBar.jsx` — will be sourced from auth context when backend is connected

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
│   ├── UserManagement.jsx          ← /admin/users ✨ + edit/deactivate
│   ├── VeterinariansMonitoring.jsx ← /admin/veterinarians ✨ NEW
│   ├── Products.jsx                ← /admin/products
│   ├── AppointmentsMonitoring.jsx  ← /admin/appointments ✨ + edit action
│   ├── OrdersMonitoring.jsx        ← /admin/orders ✨ + edit action
│   ├── ReviewsMonitoring.jsx       ← /admin/reviews ✨ NEW
│   ├── Reports.jsx                 ← /admin/reports
│   └── Settings.jsx                ← /admin/settings ✨ REDESIGNED (profile + permissions tabs)
│
├── components/
│   ├── admin/
│   │   ├── clinics/
│   │   │   ├── clinicTheme.js       ← Shared AG Grid theme
│   │   │   ├── AgGridPanel.jsx      ← Reusable AG Grid wrapper
│   │   │   ├── ClinicsTable.jsx     ← Full clinics AG Grid table
│   │   │   ├── ClinicEditModal.jsx  ← Edit existing clinic
│   │   │   └── AddClinicModal.jsx   ← Register new clinic
│   │   ├── managers/
│   │   │   └── AddManagerModal.jsx  ← Register new manager
│   │   ├── products/
│   │   │   └── AddProductModal.jsx  ← Add new product
│   │   └── settings/ ✨ NEW
│   │       ├── AdminMetaCard.jsx    ← Avatar, name, change password
│   │       ├── AdminInfosCard.jsx   ← Personal info (name, email, role)
│   │       └── AdminAddressCard.jsx ← Contact & address info
│   │
│   └── dashboard/admin/
│       ├── DashboardLayout.jsx      ← Admin shell (sidebar + topbar)
│       ├── Sidebar.jsx              ← Left navigation (all 10 links active)
│       ├── TopBar.jsx               ← Top header + profile dropdown ✨ UPDATED
│       ├── StatCard.jsx             ← KPI card component
│       ├── QuickActions.jsx         ← Dashboard shortcut buttons
│       ├── AppointmentsChart.jsx    ← Line chart
│       ├── AppointmentsByCenter.jsx ← Pie chart
│       ├── RecentAppointmentsTable.jsx  ← AG Grid (full-width)
│       ├── RecentOrders.jsx             ← AG Grid (full-width)
│       └── DateRangePicker.jsx
│
└── api/admin/
    ├── clinicApi.js          ← Clinic CRUD (mock → real)
    ├── managersApi.js        ← Manager CRUD (mock → real)
    ├── productsApi.js        ← Product CRUD (mock → real)
    ├── reportsApi.js         ← Report generation (mock → real)
    ├── settingsApi.js        ← Privilege management (mock → real)
    └── veterinarianApi.js    ← Vet data (mock → real) ✨ NEW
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
| No scrollbar on sidebar nav | Sidebar has exactly 10 active items which fit without scrolling; removing `overflow-y-auto` avoids an unwanted scrollbar appearing on medium-height viewports |
| Manager deactivation moves row to bottom | Active managers are always prioritized in the table — deactivated ones sink to the end rather than disappearing, preserving audit history |
| Admin profile split into 3 cards (`AdminMetaCard`, `AdminInfosCard`, `AdminAddressCard`) | Single Responsibility Principle — each card manages one domain (identity / personal info / contact). Makes future editing or API wiring of each section independent |
| TopBar dropdown instead of static profile button | Follows standard SaaS patterns (Notion, Linear, Vercel) — admin name is always visible, dropdown gives quick access to Settings and Sign Out without navigating away |
| Reviews page cards-only (no AG Grid toggle) | Reviews are qualitative content — a card layout with full comment text is far more readable than a grid row. No need for bulk tabular comparison here |
| `MOCK_ADMIN` constant in `Settings.jsx` | Admin profile data is co-located with the page; when backend auth is connected, replace with `useAuth()` context hook — single change point |
