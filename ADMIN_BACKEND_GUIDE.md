# Admin Backend Guide — Veterinary Clinic System

> **Purpose:** This document tells the backend developer exactly what the Admin frontend expects.
> Every endpoint, database table, request body, and response shape is specified here.
> The frontend currently uses **mock data** in `frontend/src/api/admin/`. Replace each mock call with the real `apiClient` call once the endpoint exists.

---

## 1. Authentication & Authorization

All admin endpoints must be protected.

- Admin authenticates via `POST /auth/admin/login` → receives a **JWT token**.
- All subsequent requests must include `Authorization: Bearer <token>` header.
- The backend must verify the token and confirm `role === "admin"` before processing any request below.

---

## 2. Database Tables

### 2.1 `clinics`

| Column | Type | Notes |
|---|---|---|
| `id` | `INT` PK AUTO_INCREMENT | |
| `name` | `VARCHAR(150)` | Unique, required |
| `address` | `TEXT` | Required |
| `city` | `VARCHAR(100)` | Required |
| `manager` | `VARCHAR(150)` | Manager display name |
| `contact` | `VARCHAR(30)` | Phone number |
| `email` | `VARCHAR(150)` | Unique, required |
| `description` | `TEXT` | Optional |
| `opening_time` | `TIME` | e.g. `08:00:00` |
| `closing_time` | `TIME` | e.g. `18:00:00` |
| `appointment_duration` | `INT` | Minutes, default 30 |
| `logo_url` | `VARCHAR(500)` | URL of the clinic logo image |
| `status` | `ENUM('active','inactive')` | Default `'active'` |
| `created_at` | `DATE` | Auto-set on insert |

### 2.2 `managers`

| Column | Type | Notes |
|---|---|---|
| `id` | `INT` PK AUTO_INCREMENT | |
| `name` | `VARCHAR(150)` | Required |
| `email` | `VARCHAR(150)` | Unique, required |
| `phone` | `VARCHAR(30)` | Required |
| `role` | `ENUM('Manager','Senior Manager')` | Default `'Manager'` |
| `clinic_id` | `INT` FK → `clinics.id` | Required |
| `avatar` | `VARCHAR(500)` | URL of profile photo |
| `last_online` | `DATETIME` | Updated on each login |
| `created_at` | `DATETIME` | Auto-set |

### 2.3 `manager_privileges`

| Column | Type | Notes |
|---|---|---|
| `id` | `INT` PK | |
| `manager_id` | `INT` FK → `managers.id` | |
| `privilege` | `VARCHAR(60)` | One of the privilege IDs listed in §6.4 |

### 2.4 `products`

| Column | Type | Notes |
|---|---|---|
| `id` | `INT` PK AUTO_INCREMENT | |
| `name` | `VARCHAR(200)` | Required |
| `company` | `VARCHAR(150)` | Manufacturer name |
| `category` | `ENUM('Food','Medication','Toys','Accessories','Hygiene','Supplements','Behavior')` | |
| `price` | `DECIMAL(12,2)` | In FCFA |
| `stock` | `INT` | Quantity in stock |
| `image` | `VARCHAR(500)` | URL |
| `clinic_id` | `INT` FK → `clinics.id` | Required |
| `created_at` | `DATETIME` | Auto-set |

### 2.5 `appointments` (read-only for admin)

| Column | Type | Notes |
|---|---|---|
| `id` | `INT` PK | |
| `client_id` | `INT` FK → `users.id` | |
| `clinic_id` | `INT` FK → `clinics.id` | |
| `pet_name` | `VARCHAR(100)` | |
| `date` | `DATE` | |
| `time` | `TIME` | |
| `status` | `ENUM('Scheduled','Completed','Cancelled')` | |

### 2.6 `orders` (read-only for admin)

| Column | Type | Notes |
|---|---|---|
| `id` | `INT` PK | |
| `client_id` | `INT` FK → `users.id` | |
| `clinic_id` | `INT` FK → `clinics.id` | |
| `total_amount` | `DECIMAL(12,2)` | |
| `status` | `ENUM('Processing','Completed','Cancelled')` | |
| `created_at` | `DATETIME` | |

---

## 3. Clinic Endpoints

### `GET /admin/clinics`
Returns all clinics, sorted: active first, then alphabetically by name.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "VetCare Bonanjo",
      "address": "Rue Bonanjo, Douala",
      "city": "Douala",
      "manager": "Dr. Acha Leontine",
      "contact": "+237 677 123 456",
      "email": "bonanjo@vetcare.cm",
      "description": "Full-service veterinary clinic...",
      "opening_time": "08:00",
      "closing_time": "18:00",
      "appointment_duration": 30,
      "logo_url": "https://...",
      "status": "active",
      "created_at": "2024-03-15",
      "appointments_count": 198,
      "products_count": 42,
      "orders_count": 76,
      "clients_count": 312,
      "revenue": 2450000
    }
  ]
}
```

> `appointments_count`, `products_count`, `orders_count`, `clients_count`, `revenue` are **aggregate counts** computed from related tables at query time (or cached).

---

### `POST /admin/clinics`
Register a new clinic.

**Request Body:**
```json
{
  "name": "VetCare Douala Nord",
  "address": "Avenue de la Paix, Douala",
  "city": "Douala",
  "manager": "Dr. Paul Biya",
  "contact": "+237 677 000 001",
  "email": "douala-nord@vetcare.cm",
  "description": "New clinic in northern Douala.",
  "opening_time": "08:00",
  "closing_time": "18:00",
  "appointment_duration": 30
}
```

**Response `201 Created`:**
```json
{
  "success": true,
  "data": {
    "id": 7,
    "name": "VetCare Douala Nord",
    "status": "active",
    "created_at": "2026-06-27",
    "logo_url": "https://...",
    "appointments_count": 0,
    "products_count": 0,
    "orders_count": 0,
    "clients_count": 0,
    "revenue": 0,
    ...
  }
}
```

**Validation errors `422`:**
```json
{
  "success": false,
  "errors": {
    "email": "The email has already been taken.",
    "name": "The name field is required."
  }
}
```

---

### `GET /admin/clinics/:id`
Returns full detail of a single clinic.

**Response:**
Same shape as a single clinic object from `GET /admin/clinics`, including `appointments_count`, `products_count`, `orders_count`, `clients_count`, `revenue`.

**Error `404`:**
```json
{ "success": false, "message": "Clinic not found" }
```

---

### `PUT /admin/clinics/:id`
Update clinic information.

**Request Body:** Same fields as `POST /admin/clinics` (all optional, only send what changed).

**Response `200`:**
```json
{
  "success": true,
  "data": { /* updated clinic object */ }
}
```

---

### `PATCH /admin/clinics/:id/status`
Toggle clinic status between `active` and `inactive`.

**No request body needed.**

**Response `200`:**
```json
{
  "success": true,
  "data": {
    "id": 4,
    "status": "active"
  }
}
```

---

### `GET /admin/clinics/:id/activity`
Returns activity summary for a specific clinic (used on the Clinic Detail page).

**Response:**
```json
{
  "success": true,
  "data": {
    "appointments": 198,
    "products": 42,
    "orders": 76,
    "clients": 312,
    "revenue": 2450000,
    "recentAppointments": [
      {
        "id": "APT-001",
        "client": "John Doe",
        "pet": "Bella",
        "date": "2025-05-20",
        "status": "Completed"
      }
    ],
    "recentProducts": [
      {
        "id": "PRD-001",
        "name": "Dog Food Premium",
        "price": 25000,
        "stock": 12
      }
    ],
    "recentOrders": [
      {
        "id": "ORD-001",
        "customer": "John Doe",
        "amount": 45000,
        "status": "Completed",
        "date": "2025-05-19"
      }
    ]
  }
}
```

---

## 4. Manager Endpoints

### `GET /admin/managers`
Returns all managers with their assigned clinic info.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Dr. Acha Leontine",
      "email": "bonanjo@vetcare.cm",
      "phone": "+237 677 123 456",
      "role": "Manager",
      "clinic": "VetCare Bonanjo",
      "clinic_id": 1,
      "clinic_status": "active",
      "avatar": "https://...",
      "last_online": "2026-06-26T18:30:00",
      "privileges": ["view_reports", "manage_products", "manage_orders"]
    }
  ]
}
```

---

### `POST /admin/managers`
Register a new manager.

**Request Body:**
```json
{
  "name": "Dr. Alice Nfor",
  "email": "alice@vetcare.cm",
  "phone": "+237 677 111 222",
  "role": "Manager",
  "clinic_id": 3,
  "avatar": "https://..."
}
```

**Response `201`:**
```json
{
  "success": true,
  "data": {
    "id": 7,
    "name": "Dr. Alice Nfor",
    "email": "alice@vetcare.cm",
    "phone": "+237 677 111 222",
    "role": "Manager",
    "clinic_id": 3,
    "clinic": "VetCare Bonabert",
    "clinic_status": "active",
    "avatar": "https://...",
    "last_online": null,
    "privileges": []
  }
}
```

---

### `GET /admin/managers/:id`
Get a single manager's full profile.

**Response:** Same shape as one item in `GET /admin/managers`.

---

### `PUT /admin/managers/:id`
Update manager info (name, email, phone, clinic, role).

**Request Body:** Any subset of the fields from `POST /admin/managers`.

**Response `200`:** Updated manager object.

---

### `PATCH /admin/managers/:id/privileges`
Update a manager's privilege list.

**Request Body:**
```json
{
  "privileges": ["view_reports", "manage_products", "manage_appointments"]
}
```

**Available privilege IDs:**
| ID | Label |
|---|---|
| `view_reports` | View Reports |
| `manage_products` | Manage Products |
| `manage_orders` | Manage Orders |
| `manage_appointments` | Manage Appointments |
| `manage_veterinarians` | Manage Veterinarians |
| `manage_clients` | Manage Clients |

**Response `200`:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "privileges": ["view_reports", "manage_products", "manage_appointments"]
  }
}
```

---

## 5. Product Endpoints

### `GET /admin/products`
Returns all products with their linked clinic info.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Royal Canin Adult Dog Food",
      "price": 18500,
      "stock": 24,
      "company": "Royal Canin",
      "category": "Food",
      "image": "https://...",
      "clinic_id": 1,
      "clinic_name": "VetCare Bonanjo",
      "clinic_status": "active"
    }
  ]
}
```

---

### `POST /admin/products`
Add a new product.

**Request Body:**
```json
{
  "name": "Virbac Effipro Spray",
  "company": "Virbac",
  "category": "Medication",
  "price": 12000,
  "stock": 20,
  "clinic_id": 2,
  "image": "https://..."
}
```

**Response `201`:** The newly created product object (same shape as one item in `GET /admin/products`).

---

### `GET /admin/products/:id`
Get a single product.

**Response:** Single product object.

---

### `PUT /admin/products/:id`
Update product info.

**Request Body:** Any subset of `POST /admin/products` fields.

**Response `200`:** Updated product object.

---

### `DELETE /admin/products/:id`
Remove a product.

**Response `200`:**
```json
{ "success": true, "message": "Product deleted successfully." }
```

---

### `GET /admin/products?clinic_id=:id`
Filter products by clinic.

**Response:** Same as `GET /admin/products` but filtered.

---

## 6. Reports Endpoints

### `GET /admin/reports/clinics`
Returns list of clinics available for report generation.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "VetCare Bonanjo",
      "manager": "Dr. Acha Leontine",
      "city": "Douala",
      "status": "active",
      "created_at": "2024-03-15",
      "report_types": [
        "Activity Summary",
        "Financial Report",
        "Appointments Report",
        "Products Report"
      ]
    }
  ]
}
```

---

### `POST /admin/reports/generate`
Generate a downloadable report PDF.

**Request Body:**
```json
{
  "clinic_id": 1,
  "report_type": "Financial Report"
}
```

**Response `200`:**
```json
{
  "success": true,
  "data": {
    "clinic_id": 1,
    "clinic_name": "VetCare Bonanjo",
    "report_type": "Financial Report",
    "generated_at": "2026-06-27T13:00:00",
    "file_name": "VetCare_Bonanjo_Financial_Report.pdf",
    "download_url": "https://api.vetcare.cm/admin/reports/download/abc123.pdf"
  }
}
```

The `download_url` should be a signed, time-limited URL or a direct file stream endpoint.

---

## 7. Dashboard Statistics Endpoint

### `GET /admin/stats`
Returns aggregate stats for the dashboard stat cards.

**Response:**
```json
{
  "success": true,
  "data": {
    "total_clinics": 12,
    "active_clinics": 10,
    "inactive_clinics": 2,
    "total_managers": 18,
    "total_users": 1248,
    "total_appointments": 856,
    "total_orders": 623,
    "total_revenue": 4250000,
    "new_clinics_this_month": 2,
    "new_managers_this_month": 3,
    "new_users_this_month": 124,
    "appointments_growth_percent": 15,
    "orders_growth_percent": 18,
    "revenue_growth_percent": 22
  }
}
```

---

## 8. Appointments Monitoring (Admin read-only)

### `GET /admin/appointments`
Returns all appointments across all clinics.

**Query params:** `?status=Scheduled&clinic_id=1&date_from=2026-01-01&date_to=2026-06-30`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "APT-001",
      "client_name": "John Doe",
      "pet_name": "Bella",
      "clinic_name": "VetCare Bonanjo",
      "clinic_id": 1,
      "date": "2026-05-20",
      "time": "10:00",
      "status": "Completed"
    }
  ],
  "meta": {
    "total": 856,
    "page": 1,
    "per_page": 20
  }
}
```

---

## 9. Orders Monitoring (Admin read-only)

### `GET /admin/orders`
Returns all orders across all clinics.

**Query params:** `?status=Completed&clinic_id=1`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "ORD-001",
      "customer_name": "John Doe",
      "clinic_name": "VetCare Bonanjo",
      "clinic_id": 1,
      "total_amount": 45000,
      "status": "Completed",
      "created_at": "2026-05-19T14:00:00"
    }
  ],
  "meta": {
    "total": 623,
    "page": 1,
    "per_page": 20
  }
}
```

---

## 10. Standard Error Responses

All endpoints should return consistent error envelopes:

| HTTP Code | When |
|---|---|
| `400` | Malformed request |
| `401` | Missing or invalid JWT token |
| `403` | Valid token but role is not `admin` |
| `404` | Resource not found |
| `422` | Validation failed (see example in §3) |
| `500` | Server error |

```json
{
  "success": false,
  "message": "Unauthorized",
  "errors": {}
}
```

---

## 11. Wiring the Frontend to the Real API

Each mock API file has comments showing the real call. Example from `clinicApi.js`:

```js
// MOCK (current):
export const getAdminClinics = async () => {
  return sortClinics(mockClinics);
};

// REAL (when backend is ready — uncomment):
export const getAdminClinics = async () => {
  const response = await apiClient.get("/admin/clinics");
  return response.data.data;
};
```

The `apiClient` is already set up in `frontend/src/api/apiClient.js` and handles the `Authorization` header automatically.

**Files to update when connecting:**
- `frontend/src/api/admin/clinicApi.js`
- `frontend/src/api/admin/managersApi.js`
- `frontend/src/api/admin/productsApi.js`
- `frontend/src/api/admin/reportsApi.js`
- `frontend/src/api/admin/settingsApi.js`
