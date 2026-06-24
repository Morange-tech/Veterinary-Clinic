# Veterinary Clinic — Backend Architecture & API Reference

> **Stack**: Laravel 12 · PHP 8.2+ · Laravel Sanctum 4.0 · SQLite (dev) / MySQL (prod)
> **Auth model**: Bearer token via Sanctum stored in `localStorage` as `auth_token`
> **Base URL**: `http://localhost:8000/api` (configured via `VITE_API_URL` in frontend `.env`)

---

## 1. Architecture Overview

```
┌──────────────────────────────────────────────────────────────────┐
│  React 19 SPA (port 5173)                                        │
│  Axios → Authorization: Bearer <token>                           │
└──────────────────┬───────────────────────────────────────────────┘
                   │ HTTP/JSON
┌──────────────────▼───────────────────────────────────────────────┐
│  Laravel 12 REST API (port 8000)                                 │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌───────────┐  │
│  │  Auth      │  │  Client    │  │  Clinic    │  │  Admin    │  │
│  │  Routes    │  │  Routes    │  │  Routes    │  │  Routes   │  │
│  └────────────┘  └────────────┘  └────────────┘  └───────────┘  │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │  Sanctum Middleware · Role Middleware · CORS                │ │
│  └─────────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │  Eloquent ORM → SQLite (dev) / MySQL (prod)                 │ │
│  └─────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

### Role System
| Role | Description | Dashboard |
|------|-------------|-----------|
| `client` | Pet owners who book appointments & shop | `/client/dashboard` |
| `clinic` | Veterinary center staff | `/clinic/dashboard` |
| `admin` | Platform administrators | `/admin/dashboard` |

---

## 2. Database Schema

### `users`
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `full_name` | string | Frontend field: `fullName` |
| `username` | string unique | |
| `email` | string unique | |
| `password` | string | bcrypt, rounds=12 |
| `role` | enum | `client`, `admin`, `clinic` |
| `email_verified_at` | timestamp nullable | |
| `remember_token` | string nullable | |
| `created_at` / `updated_at` | timestamps | |

### `pets`
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `user_id` | FK → users | owner |
| `name` | string | |
| `type` | enum | `Dog`, `Cat`, `Rabbit`, `Bird` |
| `breed` | string | |
| `age` | integer | years |
| `weight` | decimal(5,2) | kg |
| `gender` | enum | `Male`, `Female` |
| `color` | string | |
| `notes` | text nullable | |
| `image` | string nullable | path/URL |
| `deleted_at` | timestamp nullable | soft deletes |
| `created_at` / `updated_at` | timestamps | |

### `centers` (veterinary clinics)
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `name` | string | |
| `address` | string | |
| `contact` | string | phone number |
| `email` | string | |
| `user_id` | FK → users nullable | managing clinic user |
| `created_at` / `updated_at` | timestamps | |

### `services`
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `name` | string | Vaccination, Consultation, Grooming, Surgery, Deworming, Dental Care |
| `description` | text | |
| `price` | decimal(8,2) | |
| `duration` | integer | minutes |
| `created_at` / `updated_at` | timestamps | |

### `appointments`
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `user_id` | FK → users | client |
| `center_id` | FK → centers | |
| `appointment_date` | date | YYYY-MM-DD |
| `preferred_period` | enum | `morning`, `afternoon` |
| `pet_type` | string | snapshot from booking |
| `breed` | string | |
| `age` | integer | |
| `weight` | decimal(5,2) | |
| `services` | JSON | `["Vaccination", "Consultation"]` |
| `notes` | text nullable | |
| `status` | enum | `Pending`, `Approved`, `Cancelled`, `Completed` |
| `created_at` / `updated_at` | timestamps | |

### `notifications`
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `user_id` | FK → users | recipient |
| `title` | string | |
| `message` | text | |
| `is_read` | boolean | default false |
| `created_at` / `updated_at` | timestamps | Frontend field: `CreatedAt` |

### `products`
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `category_id` | FK → product_categories | |
| `name` | string | |
| `description` | text | |
| `price` | decimal(8,2) | |
| `stock` | integer | |
| `image` | string nullable | |
| `created_at` / `updated_at` | timestamps | |

### `product_categories`
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `name` | string | |
| `description` | text nullable | |
| `created_at` / `updated_at` | timestamps | |

### `cart_items`
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `user_id` | FK → users | |
| `product_id` | FK → products | |
| `quantity` | integer | |
| `created_at` / `updated_at` | timestamps | |

### `orders`
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `user_id` | FK → users | client |
| `status` | enum | `pending`, `processing`, `completed`, `cancelled` |
| `total` | decimal(10,2) | |
| `created_at` / `updated_at` | timestamps | |

### `order_items`
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `order_id` | FK → orders | |
| `product_id` | FK → products | |
| `quantity` | integer | |
| `unit_price` | decimal(8,2) | snapshot at order time |

### `reviews`
| Column | Type | Notes |
|--------|------|-------|
| `id` | bigint PK | |
| `user_id` | FK → users | author |
| `center_id` | FK → centers | |
| `rating` | tinyint | 1–5 |
| `comment` | text | |
| `created_at` / `updated_at` | timestamps | |

### `password_reset_tokens` (Laravel default)
| Column | Type |
|--------|------|
| `email` | string PK |
| `token` | string |
| `created_at` | timestamp nullable |

---

## 3. API Endpoints

### Standard Response Envelope
```json
// Success
{ "data": { ... } }
{ "data": [ ... ] }

// Error
{ "message": "Descriptive error", "errors": { "field": ["msg"] } }
```

All protected endpoints require: `Authorization: Bearer <sanctum_token>`

---

### 3.1 Authentication — `/auth`

#### POST `/auth/register`
Creates a new user account.

**Body**
```json
{
  "fullName": "Jane Doe",
  "username": "janedoe",
  "email": "jane@example.com",
  "password": "secret",
  "role": "client"
}
```
**Response 201**
```json
{
  "data": {
    "token": "1|abc...",
    "user": { "id": 1, "fullName": "Jane Doe", "username": "janedoe", "email": "jane@example.com", "role": "client" }
  }
}
```

#### POST `/auth/login`
**Body**
```json
{ "username": "janedoe", "password": "secret" }
```
**Response 200** — same shape as register

#### POST `/auth/forgot-password`
**Body**: `{ "email": "jane@example.com" }`
**Response 200**: `{ "data": { "message": "Reset link sent." } }`

#### POST `/auth/reset-password`
**Body**
```json
{
  "token": "abc123",
  "password": "newpassword",
  "password_confirmation": "newpassword"
}
```
**Response 200**: `{ "data": { "message": "Password reset successfully." } }`

---

### 3.2 Pets — `/pets` `[auth:sanctum]`

#### GET `/pets`
Returns all pets belonging to the authenticated user.
**Response 200**: `{ "data": [ Pet, ... ] }`

#### GET `/pets/:id`
**Response 200**: `{ "data": Pet }`
**Response 403** if pet doesn't belong to user.

#### POST `/pets`
**Body**
```json
{
  "name": "Buddy",
  "type": "Dog",
  "breed": "Labrador",
  "age": 3,
  "weight": 25.5,
  "gender": "Male",
  "color": "Golden",
  "notes": "Loves to swim"
}
```
**Response 201**: `{ "data": Pet }`

#### PUT `/pets/:id`
**Body**: same fields as POST (all optional for partial update)
**Response 200**: `{ "data": Pet }`

#### DELETE `/pets/:id`
Soft delete.
**Response 200**: `{ "data": { "message": "Pet deleted." } }`

#### GET `/pet-categories`
Public. Returns pet type list.
**Response 200**
```json
{
  "data": [
    { "id": 1, "name": "Dog", "description": "..." },
    { "id": 2, "name": "Cat", "description": "..." },
    { "id": 3, "name": "Rabbit", "description": "..." },
    { "id": 4, "name": "Bird", "description": "..." }
  ]
}
```

---

### 3.3 Appointments — `/appointments` `[auth:sanctum]`

#### GET `/appointments/availability/:centerId`
Returns available dates for a center (next 30 days).
**Response 200**
```json
{
  "data": [
    { "date": "2026-06-20", "remaining": 8 },
    { "date": "2026-06-21", "remaining": 3 }
  ]
}
```
**Logic**: Max slots per day = configurable (e.g. 10). Remaining = max − booked count for that date+center.

#### POST `/appointments`
Books a new appointment.
**Body**
```json
{
  "centerId": 1,
  "appointmentDate": "2026-06-25",
  "PrefferedPeriod": "morning",
  "petType": "Dog",
  "breed": "Labrador",
  "age": 3,
  "weight": 25.5,
  "services": ["Vaccination", "Consultation"],
  "notes": "First visit"
}
```
**Response 201**: `{ "data": Appointment }`

#### GET `/appointments`
Returns all appointments for the authenticated user.
Optional query: `?status=Pending|Approved|Cancelled|Completed`
**Response 200**: `{ "data": [ Appointment, ... ] }`

#### GET `/appointments/upcoming`
Returns the next upcoming approved appointment.
**Response 200**
```json
{
  "data": {
    "id": 5,
    "date": "2026-06-25",
    "time": "morning",
    "clinic": "Happy Paws Clinic",
    "pet": "Buddy",
    "service": "Vaccination",
    "status": "Approved"
  }
}
```

---

### 3.4 Centers — `/centers`

#### GET `/centers`
Public endpoint. Returns all veterinary centers.
**Response 200**
```json
{
  "data": [
    { "id": 1, "name": "Happy Paws Clinic", "address": "123 Main St", "contact": "+1-555-0101", "email": "info@happypaws.com" }
  ]
}
```

---

### 3.5 Notifications — `/notifications` `[auth:sanctum]`

#### GET `/notifications`
Returns notifications for the authenticated user, newest first.
**Response 200**
```json
{
  "data": [
    { "id": 1, "title": "Appointment Confirmed", "message": "...", "isRead": false, "CreatedAt": "2026-06-19T10:00:00Z" }
  ]
}
```

#### PATCH `/notifications/:id/read`
Marks one notification as read.
**Response 200**: `{ "data": Notification }`

#### PATCH `/notifications/read-all`
Marks all notifications as read for the user.
**Response 200**: `{ "data": { "message": "All notifications marked as read." } }`

---

### 3.6 Services — `/services`

#### GET `/services`
Public endpoint.
**Response 200**
```json
{
  "data": [
    { "id": 1, "name": "Vaccination", "description": "...", "price": 35.00, "duration": 30 },
    { "id": 2, "name": "Consultation", "description": "...", "price": 50.00, "duration": 45 },
    { "id": 3, "name": "Grooming", "description": "...", "price": 60.00, "duration": 60 },
    { "id": 4, "name": "Surgery", "description": "...", "price": 200.00, "duration": 120 },
    { "id": 5, "name": "Deworming", "description": "...", "price": 25.00, "duration": 20 },
    { "id": 6, "name": "Dental Care", "description": "...", "price": 80.00, "duration": 60 }
  ]
}
```

---

### 3.7 Shop — Products & Categories

#### GET `/categories`
Public. Returns product categories.
**Response 200**: `{ "data": [ { "id", "name", "description" } ] }`

#### GET `/products`
Public. Supports optional query params: `?category_id=&search=`
**Response 200**: `{ "data": [ Product, ... ] }`

#### GET `/products/:id`
Public.
**Response 200**: `{ "data": Product }`

---

### 3.8 Cart — `/cart` `[auth:sanctum]`

#### GET `/cart`
**Response 200**
```json
{
  "data": [
    {
      "id": 1,
      "productId": 3,
      "quantity": 2,
      "product": { "id": 3, "name": "Dog Food", "price": 29.99, "image": "..." }
    }
  ]
}
```

#### POST `/cart`
**Body**: `{ "productId": 3, "quantity": 2 }`
**Response 201**: `{ "data": CartItem }`

#### DELETE `/cart/:id`
**Response 200**: `{ "data": { "message": "Item removed from cart." } }`

---

### 3.9 Orders — `/orders` `[auth:sanctum]`

#### POST `/orders`
Creates an order from current cart.
**Body**: `{ "cart_item_ids": [1, 2] }` *(or derive from full cart)*
**Response 201**: `{ "data": Order }`
**Side effect**: clears purchased cart items, deducts stock.

#### GET `/orders`
**Response 200**: `{ "data": [ Order, ... ] }`

#### GET `/orders/:id`
**Response 200**: `{ "data": Order }`

---

### 3.10 Reviews — `/reviews`

#### GET `/reviews/clinic/:clinicId`
Public.
**Response 200**
```json
{
  "data": [
    { "id": 1, "author": "Jane Doe", "rating": 5, "comment": "Excellent care!" }
  ]
}
```

#### POST `/reviews` `[auth:sanctum]`
**Body**: `{ "center_id": 1, "rating": 5, "comment": "..." }`
**Response 201**: `{ "data": Review }`

---

## 4. Laravel Implementation Guide

### Middleware Stack
```php
// routes/api.php
Route::prefix('auth')->group(function () { /* public auth routes */ });
Route::middleware('auth:sanctum')->group(function () { /* protected routes */ });
Route::middleware(['auth:sanctum', 'role:clinic'])->group(function () { /* clinic routes */ });
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () { /* admin routes */ });
```

### Custom Role Middleware
```php
// app/Http/Middleware/RoleMiddleware.php
public function handle(Request $request, Closure $next, string $role): Response
{
    if ($request->user()->role !== $role) {
        return response()->json(['message' => 'Forbidden'], 403);
    }
    return $next($request);
}
```

### CORS Configuration
```php
// config/cors.php
'allowed_origins' => ['http://localhost:5173'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
'supports_credentials' => true,
```

### Sanctum Token Flow
```php
// AuthController@login
$token = $user->createToken('auth_token')->plainTextToken;
return response()->json([
    'data' => [
        'token' => $token,
        'user' => [
            'id' => $user->id,
            'fullName' => $user->full_name,
            'username' => $user->username,
            'email' => $user->email,
            'role' => $user->role,
        ]
    ]
]);
```

### Field Name Mapping (snake_case DB → camelCase API)
| Database column | API JSON key |
|-----------------|--------------|
| `full_name` | `fullName` |
| `user_id` | `userId` |
| `center_id` | `centerId` |
| `is_read` | `isRead` |
| `appointment_date` | `appointmentDate` |
| `preferred_period` | `PrefferedPeriod` |
| `created_at` | `CreatedAt` (notifications) / `createdAt` (others) |

Use `$appends` and `getXxxAttribute()` or API Resources (`JsonResource`) to transform.

### Recommended Artisan Commands
```bash
php artisan make:model Pet -mrc          # model + migration + resource controller
php artisan make:model Appointment -mrc
php artisan make:model Center -mrc
php artisan make:model Notification -mc
php artisan make:model Product -mrc
php artisan make:model Order -mrc
php artisan make:model Review -mrc
php artisan make:resource PetResource
php artisan make:middleware RoleMiddleware
php artisan sanctum:install
php artisan migrate --seed
```

---

## 5. Environment Variables

### Backend `.env` (key additions)
```env
APP_NAME="Veterinary Clinic"
APP_ENV=local
APP_KEY=           # php artisan key:generate
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=vetclinic
DB_USERNAME=root
DB_PASSWORD=

SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DOMAIN=localhost

MAIL_MAILER=smtp
MAIL_HOST=mailpit
MAIL_PORT=1025
MAIL_FROM_ADDRESS="no-reply@vetclinic.com"
MAIL_FROM_NAME="Veterinary Clinic"

FRONTEND_URL=http://localhost:5173
```

### Frontend `.env`
```env
VITE_API_URL=http://localhost:8000/api
```

---

## 6. Implementation Priority

| Priority | Module | Endpoints | Depends On |
|----------|--------|-----------|-----------|
| 1 | Auth | register, login, logout | users table |
| 2 | Pets | CRUD + categories | auth |
| 3 | Centers | list | centers table |
| 4 | Services | list | services table |
| 5 | Appointments | availability, book, list, upcoming | auth, centers, services |
| 6 | Notifications | list, mark read | appointments (triggers) |
| 7 | Products & Categories | list, detail | product_categories, products |
| 8 | Cart | CRUD | auth, products |
| 9 | Orders | create, list, detail | auth, cart |
| 10 | Reviews | list by clinic, create | auth, centers |
| 11 | Password Reset | forgot, reset | mail config |
| 12 | Clinic Dashboard | appointments management | clinic role |
| 13 | Admin Dashboard | user/clinic management | admin role |

---

## 7. Auto-Notification Triggers

When an appointment status changes, create a notification for the client:

| Event | Title | Message |
|-------|-------|---------|
| Appointment created | "Appointment Received" | "Your appointment for [date] is pending approval." |
| Status → Approved | "Appointment Confirmed" | "Your appointment on [date] at [clinic] is confirmed." |
| Status → Cancelled | "Appointment Cancelled" | "Your appointment on [date] has been cancelled." |
| Status → Completed | "Visit Completed" | "Your visit on [date] is marked as completed. Thank you!" |

---

## 8. Files to Create in Backend

```
backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── AuthController.php
│   │   │   ├── PetController.php
│   │   │   ├── CenterController.php
│   │   │   ├── AppointmentController.php
│   │   │   ├── NotificationController.php
│   │   │   ├── ServiceController.php
│   │   │   ├── ProductController.php
│   │   │   ├── CartController.php
│   │   │   ├── OrderController.php
│   │   │   └── ReviewController.php
│   │   ├── Middleware/
│   │   │   └── RoleMiddleware.php
│   │   └── Resources/
│   │       ├── PetResource.php
│   │       ├── AppointmentResource.php
│   │       ├── NotificationResource.php
│   │       └── UserResource.php
│   └── Models/
│       ├── User.php          (update: add role, full_name)
│       ├── Pet.php
│       ├── Center.php
│       ├── Appointment.php
│       ├── Notification.php
│       ├── Service.php
│       ├── Product.php
│       ├── ProductCategory.php
│       ├── CartItem.php
│       ├── Order.php
│       ├── OrderItem.php
│       └── Review.php
├── database/
│   ├── migrations/
│   │   ├── xxxx_create_pets_table.php
│   │   ├── xxxx_create_centers_table.php
│   │   ├── xxxx_create_appointments_table.php
│   │   ├── xxxx_create_notifications_table.php
│   │   ├── xxxx_create_services_table.php
│   │   ├── xxxx_create_products_table.php
│   │   ├── xxxx_create_product_categories_table.php
│   │   ├── xxxx_create_cart_items_table.php
│   │   ├── xxxx_create_orders_table.php
│   │   ├── xxxx_create_order_items_table.php
│   │   └── xxxx_create_reviews_table.php
│   └── seeders/
│       ├── DatabaseSeeder.php
│       ├── UserSeeder.php
│       ├── CenterSeeder.php
│       └── ServiceSeeder.php
└── routes/
    └── api.php
```
