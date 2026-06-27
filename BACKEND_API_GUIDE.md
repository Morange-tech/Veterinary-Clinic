# Backend API Guide — Vet Clinic Dashboard

This guide documents the endpoints, HTTP methods, request/response payloads, and database tables the backend must expose so the clinic dashboard frontend (`frontend/src/api/clinic`) works correctly.

---

## 1. General Conventions

- **Base URL:** configured via the frontend environment variable `VITE_API_URL`.
- **Authentication:** all clinic endpoints require a valid Bearer token sent in the `Authorization` header (`Authorization: Bearer <token>`). The token is stored in `localStorage` under `auth_token` after login/registration.
- **Content-Type:** `application/json` for request bodies.
- **Response shape:** the frontend expects the API response body to be returned directly (e.g., `response.data`). Successful responses should return `200 OK`, `201 Created`, or `204 No Content` as appropriate.
- **CORS:** enable CORS for the frontend origin in non-production environments.

---

## 2. Database Tables

The backend must provide at least the following tables/entities. Field names below match the frontend mock data exactly.

### 2.1 `appointments`

| Column | Type | Notes |
|--------|------|-------|
| `id` | integer / UUID | primary key |
| `pet_name` | string | |
| `owner_name` | string | |
| `service` | string | e.g., "Vaccination", "Surgery" |
| `appointment_date` | date / datetime | |
| `status` | enum/string | values: `PENDING`, `APPROVED`, `COMPLETED`, `CANCELLED` |
| `phone` | string | optional |
| `notes` | text | optional |
| `created_at` / `updated_at` | timestamps | |

### 2.2 `orders`

| Column | Type | Notes |
|--------|------|-------|
| `id` | integer / UUID | primary key |
| `order_code` | string | unique, human-readable, e.g., `ORD-001` |
| `total_amount` | integer | amount in smallest currency unit (e.g., XAF) |
| `status` | enum/string | values: `PENDING`, `PROCESSING`, `COMPLETED`, `CANCELLED` |
| `phone` | string | customer phone |
| `delivery_address` | string | |
| `created_at` / `updated_at` | timestamps | |
| `items` | JSON / related table | order line items (optional for dashboard v1) |

### 2.3 `products`

| Column | Type | Notes |
|--------|------|-------|
| `id` | integer / UUID | primary key |
| `name` | string | |
| `category` | string | e.g., "Nutrition", "Medication", "Supplements" |
| `price` | integer | |
| `stock` | integer | |
| `image_url` | string | URL to product image |
| `is_active` | boolean | |
| `description` | text | optional |
| `created_at` / `updated_at` | timestamps | |

### 2.4 `reviews`

| Column | Type | Notes |
|--------|------|-------|
| `id` | integer / UUID | primary key |
| `customer_name` | string | |
| `rating` | integer | 1–5 |
| `comment` | text | |
| `created_at` | date / datetime | |
| `is_visible` | boolean | controls visibility on public pages |
| `updated_at` | timestamp | |

### 2.5 `veterinarians`

| Column | Type | Notes |
|--------|------|-------|
| `id` | integer / UUID | primary key |
| `first_name` | string | |
| `last_name` | string | |
| `specialty` | string | e.g., "General Practice", "Surgery", "Vaccination" |
| `years_experience` | integer | |
| `phone` | string | |
| `rating` | decimal / float | e.g., `4.8` |
| `is_available` | boolean | |
| `image_url` | string | URL to profile image |
| `bio` | text | optional |
| `created_at` / `updated_at` | timestamps | |

### 2.6 `clinic_settings` (single row / singleton)

| Column | Type | Notes |
|--------|------|-------|
| `id` | integer / UUID | primary key |
| `name` | string | clinic name |
| `description` | text | |
| `phone` | string | |
| `email` | string | |
| `address` | string | |
| `city` | string | |
| `logo_url` | string | optional |
| `opening_time` | time | e.g., `08:00` |
| `closing_time` | time | e.g., `18:00` |
| `appointment_duration` | integer | minutes, e.g., `30` |
| `notify_appointments` | boolean | |
| `notify_orders` | boolean | |
| `notify_reviews` | boolean | |
| `notify_low_stock` | boolean | |
| `updated_at` | timestamp | |

### 2.7 `users` (already used by auth)

| Column | Type | Notes |
|--------|------|-------|
| `id` | integer / UUID | primary key |
| `name` | string | full name |
| `email` | string | unique |
| `password` | hashed string | |
| `profile_image_url` | string | optional |
| `role` | enum/string | e.g., `clinic_manager`, `admin` |
| `created_at` / `updated_at` | timestamps | |

---

## 3. Endpoints

### 3.1 Appointments

| Method | Endpoint | Description | Request Body | Expected Response |
|--------|----------|-------------|--------------|-------------------|
| `GET` | `/clinic/appointments` | List all clinic appointments | — | Array of appointment objects |
| `PATCH` | `/clinic/appointments/{id}/approve` | Approve a pending appointment | — | Updated appointment object |
| `PATCH` | `/clinic/appointments/{id}/cancel` | Cancel an appointment | — | Updated appointment object |
| `PATCH` | `/clinic/appointments/{id}/complete` | Mark an appointment as completed | — | Updated appointment object |

**Appointment object example:**

```json
{
  "id": 1,
  "pet_name": "Bella",
  "owner_name": "John Doe",
  "service": "Vaccination",
  "appointment_date": "2026-06-25T10:00:00Z",
  "status": "PENDING",
  "phone": "699112233",
  "notes": "First visit",
  "created_at": "2026-06-20T08:00:00Z",
  "updated_at": "2026-06-20T08:00:00Z"
}
```

### 3.2 Dashboard

| Method | Endpoint | Description | Request Body | Expected Response |
|--------|----------|-------------|--------------|-------------------|
| `GET` | `/clinic/dashboard` | Return aggregated clinic stats | — | Dashboard stats object |

**Dashboard stats object example (suggested):**

```json
{
  "total_appointments": 12,
  "pending_appointments": 3,
  "total_orders": 45,
  "pending_orders": 5,
  "total_products": 28,
  "low_stock_products": 4,
  "total_reviews": 18,
  "average_rating": 4.6,
  "total_veterinarians": 6,
  "available_veterinarians": 5
}
```

> The frontend currently expects the raw response body. The backend can shape the payload as shown above, or the frontend can be adjusted if the backend returns a different structure.

### 3.3 Orders

| Method | Endpoint | Description | Request Body | Expected Response |
|--------|----------|-------------|--------------|-------------------|
| `GET` | `/orders` | List all orders | — | Array of order objects |
| `GET` | `/orders/{id}` | Get a single order by ID | — | Order object |
| `PATCH` | `/orders/{id}/status` | Update order status | `{ "status": "PROCESSING" }` | Updated order object |
| `DELETE` | `/orders/{id}` | Delete an order | — | `204 No Content` or success object |

**Order object example:**

```json
{
  "id": 1,
  "order_code": "ORD-001",
  "total_amount": 25000,
  "status": "PENDING",
  "phone": "699112233",
  "delivery_address": "Akwa, Douala",
  "created_at": "2026-06-20T10:00:00Z",
  "updated_at": "2026-06-20T10:00:00Z"
}
```

**Allowed status values:** `PENDING`, `PROCESSING`, `COMPLETED`, `CANCELLED`.

### 3.4 Products

| Method | Endpoint | Description | Request Body | Expected Response |
|--------|----------|-------------|--------------|-------------------|
| `GET` | `/clinic/products` | List all products | — | Array of product objects |
| `POST` | `/clinic/products` | Create a new product | Product object (without `id`) | Created product object (`201 Created`) |
| `PUT` | `/clinic/products/{id}` | Update a product | Product object | Updated product object |
| `DELETE` | `/clinic/products/{id}` | Delete a product | — | `204 No Content` or success object |

**Product object example:**

```json
{
  "id": 1,
  "name": "Premium Dog Food",
  "category": "Nutrition",
  "price": 12000,
  "stock": 24,
  "image_url": "https://placehold.co/600x400",
  "is_active": true,
  "description": "High quality nutrition.",
  "created_at": "2026-06-20T10:00:00Z",
  "updated_at": "2026-06-20T10:00:00Z"
}
```

### 3.5 Reviews

| Method | Endpoint | Description | Request Body | Expected Response |
|--------|----------|-------------|--------------|-------------------|
| `GET` | `/reviews` | List all reviews | — | Array of review objects |
| `GET` | `/reviews/{id}` | Get a single review by ID | — | Review object |
| `PATCH` | `/reviews/{id}/hide` | Hide a review from public pages | — | Updated review object |
| `PATCH` | `/reviews/{id}/show` | Show a review on public pages | — | Updated review object |
| `DELETE` | `/reviews/{id}` | Delete a review | — | `204 No Content` or success object |

**Review object example:**

```json
{
  "id": 1,
  "customer_name": "Maurice N.",
  "rating": 5,
  "comment": "Excellent service. The veterinarian was very professional...",
  "created_at": "2026-06-15T10:00:00Z",
  "is_visible": true,
  "updated_at": "2026-06-15T10:00:00Z"
}
```

### 3.6 Settings

#### 3.6.1 Clinic settings

| Method | Endpoint | Description | Request Body | Expected Response |
|--------|----------|-------------|--------------|-------------------|
| `GET` | `/clinic/settings` | Get clinic settings | — | Clinic settings object |
| `PUT` | `/clinic/settings` | Update clinic settings | Clinic settings object | Updated clinic settings object |

**Clinic settings object example:**

```json
{
  "name": "Paws & Care Veterinary Clinic",
  "description": "Professional veterinary services",
  "phone": "699112233",
  "email": "clinic@email.com",
  "address": "Akwa, Douala",
  "city": "Douala",
  "logo_url": "",
  "opening_time": "08:00",
  "closing_time": "18:00",
  "appointment_duration": 30,
  "notify_appointments": true,
  "notify_orders": true,
  "notify_reviews": true,
  "notify_low_stock": true
}
```

#### 3.6.2 Account / profile settings

| Method | Endpoint | Description | Request Body | Expected Response |
|--------|----------|-------------|--------------|-------------------|
| `GET` | `/users/profile` | Get current user's profile | — | User profile object |
| `PUT` | `/users/profile` | Update current user's profile | User profile object | Updated user profile object |
| `PUT` | `/clinic/change-password` | Change current user's password | Password change payload | Success object |

**User profile object example:**

```json
{
  "id": 1,
  "name": "Clinic Manager",
  "email": "manager@clinic.com",
  "profile_image_url": ""
}
```

**Change password payload example:**

```json
{
  "currentPassword": "oldPassword123",
  "newPassword": "newPassword456",
  "confirmPassword": "newPassword456"
}
```

> The backend should validate that `newPassword` matches `confirmPassword` and that `currentPassword` is correct before updating the password.

### 3.7 Veterinarians

| Method | Endpoint | Description | Request Body | Expected Response |
|--------|----------|-------------|--------------|-------------------|
| `GET` | `/clinic/veterinarians` | List all veterinarians | — | Array of veterinarian objects |
| `POST` | `/clinic/veterinarians` | Create a veterinarian | Veterinarian object (without `id`) | Created veterinarian object (`201 Created`) |
| `PUT` | `/clinic/veterinarians/{id}` | Update a veterinarian | Veterinarian object | Updated veterinarian object |
| `DELETE` | `/clinic/veterinarians/{id}` | Delete a veterinarian | — | `204 No Content` or success object |

**Veterinarian object example:**

```json
{
  "id": 1,
  "first_name": "Michael",
  "last_name": "Johnson",
  "specialty": "General Practice",
  "years_experience": 8,
  "phone": "+237699123456",
  "rating": 4.8,
  "is_available": true,
  "image_url": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
  "bio": "Experienced veterinarian specializing in preventive care.",
  "created_at": "2026-06-20T10:00:00Z",
  "updated_at": "2026-06-20T10:00:00Z"
}
```

---

## 4. Validation & Error Handling

- Return `400 Bad Request` for invalid request payloads with a clear error message.
- Return `401 Unauthorized` when the token is missing or invalid.
- Return `403 Forbidden` when the user does not have the `clinic_manager` / clinic role.
- Return `404 Not Found` when a resource by ID does not exist.
- Return `422 Unprocessable Entity` for validation errors (Laravel convention).

**Example validation error response:**

```json
{
  "message": "The given data was invalid.",
  "errors": {
    "email": ["The email field is required."]
  }
}
```

---

## 5. Notes for Implementation

- The frontend currently uses **mock data** for Products, Reviews, Veterinarians, Orders, and Settings. Once the backend endpoints above are live, the frontend should switch to the real backend calls (the commented-out code in the API files shows the intended endpoints).
- Status values should be kept consistent with the examples above to avoid UI mismatches.
- Timestamps can be ISO 8601 strings (`2026-06-20T10:00:00Z`) or date strings (`2026-06-20`), as long as the frontend formats are compatible.
- For the dashboard endpoint, the backend should return aggregated counts. The exact field names can be negotiated, but the suggested structure in section 3.2 is a good starting point.
- The `users/profile` endpoints should return the **currently authenticated** user's data.
- The `clinic/settings` table should be treated as a singleton (one record per clinic). If the clinic concept is multi-tenant, the backend should scope settings by the authenticated user's clinic.
