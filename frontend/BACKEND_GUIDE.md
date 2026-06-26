# Backend Implementation Guide - Veterinary Clinic Management System

## Overview
This guide provides detailed specifications for implementing the backend API to connect with the frontend. The frontend is fully prepared with all API calls and expects specific response formats.

## Current Frontend Implementation Status

### ✅ Fully Implemented Frontend Features

**Authentication System**:
- Login/Register for all roles (client, admin, clinic)
- Password reset flow (forgot password, reset password)
- JWT token management
- Protected routes with role-based access

**Client Features** (100% Complete):
- Dashboard with stats
- Pet management (Add, Edit, Delete, List, Details)
- Appointment booking with availability checking
- Appointment history and upcoming appointments
- Notifications with read/unread status
- **Shop/E-commerce** (100% Complete):
  - Product listing with search, filter, and sort
  - Product details page
  - Shopping cart with add/remove functionality
  - Checkout with delivery information form
  - Order history and order details
  - Order success page

**Clinic Features** (87.5% Complete - 7/8 pages):
- Dashboard with statistics
- Appointment management (approve, cancel, complete)
- Order management
- Product management (CRUD)
- Review management (hide, show, delete)
- Veterinarian management (CRUD)
- Settings management
- ❌ Services Management (0 bytes - NOT IMPLEMENTED)

**Public Features** (100% Complete):
- Home page
- About page
- Contact page
- Services listing
- Find Veterinarian page
- Clinic details with reviews
- Veterinary Centers listing

### ⏳ Partially Implemented Frontend Features

**Admin Features** (16.7% Complete - 1/6 pages):
- ✅ Dashboard (implemented)
- ❌ Appointments Monitoring (0 bytes - NOT IMPLEMENTED)
- ❌ Clinic Management (0 bytes - NOT IMPLEMENTED)
- ❌ Orders Monitoring (0 bytes - NOT IMPLEMENTED)
- ❌ User Management (0 bytes - NOT IMPLEMENTED)
- ❌ Reports (0 bytes - NOT IMPLEMENTED)

### 🔄 Backend Implementation Requirements

**PHASE 1 - CRITICAL (Must have for MVP)**:
1. **Authentication Endpoints** (4 endpoints):
   - POST /auth/login
   - POST /auth/register
   - POST /auth/forgot-password
   - POST /auth/reset-password

2. **Pet Management** (6 endpoints):
   - GET /pet-categories
   - GET /pets
   - GET /pets/:id
   - POST /pets
   - PUT /pets/:id
   - DELETE /pets/:id

3. **Appointment Management** (4 endpoints):
   - GET /appointments/availability/:centerId
   - POST /appointments
   - GET /appointments
   - GET /appointments/upcoming

4. **Notification System** (3 endpoints):
   - GET /notifications
   - PATCH /notifications/:id/read
   - PATCH /notifications/read-all

5. **Center/Clinic Public** (2 endpoints):
   - GET /centers
   - GET /clinics/:id

6. **Shop/E-commerce** (9 endpoints):
   - GET /products
   - GET /products/:id
   - GET /product-categories
   - GET /cart
   - POST /cart
   - DELETE /cart/:id
   - POST /orders (payload: name, phone, address, notes)
   - GET /orders
   - GET /orders/:id

7. **Services** (1 endpoint):
   - GET /services

8. **Reviews Public** (2 endpoints):
   - GET /reviews/clinic/:id
   - POST /reviews

**PHASE 2 - CLINIC DASHBOARD (High Priority)**:
9. **Clinic Dashboard** (1 endpoint):
   - GET /clinic/dashboard

10. **Clinic Appointments** (4 endpoints):
    - GET /clinic/appointments
    - PATCH /clinic/appointments/:id/approve
    - PATCH /clinic/appointments/:id/cancel
    - PATCH /clinic/appointments/:id/complete

11. **Clinic Orders** (3 endpoints):
    - GET /orders (clinic context)
    - PATCH /orders/:id/status
    - DELETE /orders/:id

12. **Clinic Products** (4 endpoints):
    - GET /clinic/products
    - POST /clinic/products
    - PUT /clinic/products/:id
    - DELETE /clinic/products/:id

13. **Clinic Reviews** (5 endpoints):
    - GET /reviews (clinic context)
    - GET /reviews/:id
    - PATCH /reviews/:id/hide
    - PATCH /reviews/:id/show
    - DELETE /reviews/:id

14. **Clinic Veterinarians** (4 endpoints):
    - GET /clinic/veterinarians
    - POST /clinic/veterinarians
    - PUT /clinic/veterinarians/:id
    - DELETE /clinic/veterinarians/:id

15. **Clinic Settings** (4 endpoints):
    - GET /clinic/settings
    - PUT /clinic/settings
    - PUT /clinic/change-password
    - GET /users/profile
    - PUT /users/profile

**PHASE 3 - ADMIN DASHBOARD (Low Priority - Frontend mostly empty)**:
16. **Admin Dashboard** (1 endpoint):
    - GET /admin/dashboard

17. **Admin Appointments** (1 endpoint):
    - GET /admin/appointments

18. **Admin Orders** (1 endpoint):
    - GET /admin/orders

19. **Admin Clinics** (3 endpoints):
    - GET /admin/clinics
    - POST /admin/clinics
    - PUT /admin/clinics/:id
    - DELETE /admin/clinics/:id

20. **Admin Users** (3 endpoints):
    - GET /admin/users
    - PUT /admin/users/:id
    - DELETE /admin/users/:id

21. **Admin Reports** (multiple endpoints):
    - GET /admin/reports/appointments
    - GET /admin/reports/orders
    - GET /admin/reports/revenue

**TOTAL ENDPOINTS NEEDED**: ~58 endpoints

## Prerequisites

### Environment Setup
1. Set up your backend server (Node.js/Express, Python/Django, PHP/Laravel, etc.)
2. Configure CORS to allow requests from the frontend
3. Set up JWT authentication for Bearer token handling
4. Configure database (MySQL, PostgreSQL, MongoDB, etc.)

### Environment Variables
The frontend expects the backend URL to be configured in `.env`:
```
VITE_API_URL=http://localhost:8000/api
```

**Important**: Ensure your backend listens on the port specified in `VITE_API_URL`.

## API Specifications

### Base URL
All endpoints should be relative to the base URL configured in `VITE_API_URL`.

### Standard Response Format
All endpoints should return JSON responses with the following structure:

**Success Response**:
```json
{
  "data": { ... },
  "message": "Success message (optional)"
}
```

**Error Response**:
```json
{
  "message": "Error description",
  "errors": { ... }  // Optional validation errors
}
```

**Authentication Response**:
```json
{
  "token": "jwt_token_string",
  "user": {
    "id": 1,
    "fullName": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "client"
  }
}
```

---

## Authentication Endpoints

### 1. Login
**Endpoint**: `POST /auth/login`

**Request Body**:
```json
{
  "username": "johndoe",
  "password": "password123"
}
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "fullName": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "client"
  }
}
```

**Implementation Notes**:
- Validate credentials
- Generate JWT token
- Return token and user data
- Token should include user role for authorization

---

### 2. Register
**Endpoint**: `POST /auth/register`

**Request Body**:
```json
{
  "fullName": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "role": "client"
}
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "fullName": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "client"
  }
}
```

**Implementation Notes**:
- Validate all fields
- Check for existing username/email
- Hash password before storing
- Generate JWT token
- Support roles: client, admin, clinic

---

### 3. Forgot Password
**Endpoint**: `POST /auth/forgot-password`

**Request Body**:
```json
{
  "email": "john@example.com"
}
```

**Response**:
```json
{
  "message": "Password reset email sent"
}
```

**Implementation Notes**:
- Check if email exists
- Generate password reset token
- Send email with reset link
- Token should be valid for limited time (e.g., 1 hour)
- Store token in database with expiration

---

### 4. Reset Password
**Endpoint**: `POST /auth/reset-password`

**Request Body**:
```json
{
  "token": "reset_token_string",
  "password": "newpassword123",
  "password_confirmation": "newpassword123"
}
```

**Response**:
```json
{
  "message": "Password reset successfully"
}
```

**Implementation Notes**:
- Validate token
- Check token expiration
- Validate password match
- Hash new password
- Invalidate reset token

---

## Appointment Endpoints

### 5. Get Availability
**Endpoint**: `GET /appointments/availability/:centerId`

**URL Parameter**:
- `centerId`: ID of the veterinary center

**Response**:
```json
[
  {
    "date": "2026-06-20",
    "remaining": 5
  },
  {
    "date": "2026-06-21",
    "remaining": 3
  },
  {
    "date": "2026-06-22",
    "remaining": 0
  }
]
```

**Implementation Notes**:
- Return available dates for next 30 days
- Calculate remaining slots based on existing appointments
- Filter out dates with 0 remaining slots
- Sort by date ascending

---

### 6. Create Appointment
**Endpoint**: `POST /appointments`

**Request Body**:
```json
{
  "centerId": 1,
  "appointmentDate": "2026-06-20",
  "PrefferedPeriod": "morning",
  "petType": "Dog",
  "breed": "Golden Retriever",
  "age": 3,
  "weight": 25,
  "services": ["Vaccination", "Consultation"],
  "notes": "Pet is friendly"
}
```

**Response**:
```json
{
  "id": 1,
  "centerId": 1,
  "appointmentDate": "2026-06-20",
  "PrefferedPeriod": "morning",
  "petType": "Dog",
  "breed": "Golden Retriever",
  "age": 3,
  "weight": 25,
  "services": ["Vaccination", "Consultation"],
  "notes": "Pet is friendly",
  "status": "Pending",
  "userId": 1,
  "createdAt": "2026-06-08T10:00:00Z"
}
```

**Implementation Notes**:
- Require authentication (Bearer token)
- Validate all fields
- Check availability for the selected date/period
- Associate with authenticated user
- Set initial status to "Pending"
- Services should be stored as array or separate table

---

### 7. Get All Appointments
**Endpoint**: `GET /appointments`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
[
  {
    "id": 1,
    "centerId": 1,
    "appointmentDate": "2026-06-20",
    "PrefferedPeriod": "morning",
    "petType": "Dog",
    "breed": "Golden Retriever",
    "age": 3,
    "weight": 25,
    "services": ["Vaccination", "Consultation"],
    "notes": "Pet is friendly",
    "status": "Pending",
    "createdAt": "2026-06-08T10:00:00Z"
  }
]
```

**Implementation Notes**:
- Require authentication
- Return only appointments for authenticated user (client role)
- For admin/clinic roles, return all relevant appointments
- Support filtering by status, date range
- Sort by date descending

---

### 8. Get Upcoming Appointment
**Endpoint**: `GET /appointments/upcoming`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": 1,
  "date": "2026-06-20",
  "time": "09:00 AM",
  "clinic": "VetCare Douala Akwa",
  "pet": "Buddy",
  "service": "Vaccination",
  "status": "Approved"
}
```

**Implementation Notes**:
- Require authentication
- Return the next scheduled appointment
- Filter by status "Approved" or "Confirmed"
- Date should be today or in the future
- Return null if no upcoming appointment

---

## Pet Endpoints

### 9. Get Pet Categories
**Endpoint**: `GET /pet-categories`

**Response**:
```json
[
  {
    "id": 1,
    "name": "Dog",
    "description": "Dogs of all breeds"
  },
  {
    "id": 2,
    "name": "Cat",
    "description": "Cats of all breeds"
  }
]
```

**Implementation Notes**:
- Return all pet categories
- Can be static or from database

---

### 10. Get All Pets
**Endpoint**: `GET /pets`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
[
  {
    "id": 1,
    "name": "Buddy",
    "type": "Dog",
    "breed": "Golden Retriever",
    "age": 3,
    "weight": 25,
    "gender": "Male",
    "color": "Golden",
    "notes": "Very friendly",
    "image": "https://example.com/buddy.jpg",
    "userId": 1
  }
]
```

**Implementation Notes**:
- Require authentication
- Return only pets for authenticated user
- Support search/filter by name, breed
- Sort by creation date descending

---

### 11. Get Pet by ID
**Endpoint**: `GET /pets/:id`

**URL Parameter**:
- `id`: Pet ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": 1,
  "name": "Buddy",
  "type": "Dog",
  "breed": "Golden Retriever",
  "age": 3,
  "weight": 25,
  "gender": "Male",
  "color": "Golden",
  "notes": "Very friendly",
  "image": "https://example.com/buddy.jpg",
  "userId": 1
}
```

**Implementation Notes**:
- Require authentication
- Return pet only if belongs to authenticated user
- Return 404 if not found or unauthorized

---

### 12. Create Pet
**Endpoint**: `POST /pets`

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "name": "Buddy",
  "type": "Dog",
  "breed": "Golden Retriever",
  "age": 3,
  "weight": 25,
  "gender": "Male",
  "color": "Golden",
  "notes": "Very friendly"
}
```

**Response**:
```json
{
  "id": 1,
  "name": "Buddy",
  "type": "Dog",
  "breed": "Golden Retriever",
  "age": 3,
  "weight": 25,
  "gender": "Male",
  "color": "Golden",
  "notes": "Very friendly",
  "image": null,
  "userId": 1,
  "createdAt": "2026-06-08T10:00:00Z"
}
```

**Implementation Notes**:
- Require authentication
- Associate with authenticated user
- Validate all fields
- Handle image upload if provided
- Type should be one of: Dog, Cat, Rabbit, Bird

---

### 13. Update Pet
**Endpoint**: `PUT /pets/:id`

**URL Parameter**:
- `id`: Pet ID

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "name": "Buddy",
  "type": "Dog",
  "breed": "Golden Retriever",
  "age": 4,
  "weight": 26,
  "gender": "Male",
  "color": "Golden",
  "notes": "Very friendly, updated weight"
}
```

**Response**:
```json
{
  "id": 1,
  "name": "Buddy",
  "type": "Dog",
  "breed": "Golden Retriever",
  "age": 4,
  "weight": 26,
  "gender": "Male",
  "color": "Golden",
  "notes": "Very friendly, updated weight",
  "image": null,
  "userId": 1,
  "updatedAt": "2026-06-08T11:00:00Z"
}
```

**Implementation Notes**:
- Require authentication
- Update only if pet belongs to authenticated user
- Validate all fields
- Support partial updates

---

### 14. Delete Pet
**Endpoint**: `DELETE /pets/:id`

**URL Parameter**:
- `id`: Pet ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "message": "Pet deleted successfully"
}
```

**Implementation Notes**:
- Require authentication
- Delete only if pet belongs to authenticated user
- Soft delete recommended (set deleted_at timestamp)
- Return 404 if not found or unauthorized

---

## Center Endpoints

### 15. Get All Centers
**Endpoint**: `GET /centers`

**Response**:
```json
[
  {
    "id": 1,
    "name": "VetCare Douala Akwa",
    "address": "Akwa, Douala",
    "contact": "+237699123456",
    "email": "akwa@vetcare.cm"
  },
  {
    "id": 2,
    "name": "VetCare Bonanjo",
    "address": "Bonanjo, Douala",
    "contact": "+237699789012",
    "email": "bonanjo@vetcare.cm"
  }
]
```

**Implementation Notes**:
- Public endpoint (no authentication required)
- Return all active veterinary centers
- Support search parameter (currently commented out in frontend)
- Can include additional fields: hours, services, rating

---

## Notification Endpoints

### 16. Get All Notifications
**Endpoint**: `GET /notifications`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
[
  {
    "id": 1,
    "title": "Appointment Confirmed",
    "message": "Your appointment on June 20, 2026 has been confirmed.",
    "isRead": false,
    "CreatedAt": "2026-06-08T10:00:00Z"
  },
  {
    "id": 2,
    "title": "Vaccination Reminder",
    "message": "Don't forget Buddy's vaccination is due next week.",
    "isRead": true,
    "CreatedAt": "2026-06-07T15:30:00Z"
  }
]
```

**Implementation Notes**:
- Require authentication
- Return only notifications for authenticated user
- Sort by creation date descending
- Limit to most recent (frontend shows first 5)

---

### 17. Mark Notification as Read
**Endpoint**: `PATCH /notifications/:id/read`

**URL Parameter**:
- `id`: Notification ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": 1,
  "title": "Appointment Confirmed",
  "message": "Your appointment on June 20, 2026 has been confirmed.",
  "isRead": true,
  "CreatedAt": "2026-06-08T10:00:00Z"
}
```

**Implementation Notes**:
- Require authentication
- Update only if notification belongs to authenticated user
- Set isRead to true
- Return updated notification

---

### 18. Mark All Notifications as Read
**Endpoint**: `PATCH /notifications/read-all`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "message": "All notifications marked as read"
}
```

**Implementation Notes**:
- Require authentication
- Update all unread notifications for authenticated user
- Set isRead to true for all

---

## Service Endpoints

### 19. Get All Services
**Endpoint**: `GET /services`

**Response**:
```json
[
  {
    "id": 1,
    "name": "Vaccination",
    "description": "Pet vaccination services",
    "price": 5000,
    "duration": 30
  },
  {
    "id": 2,
    "name": "Consultation",
    "description": "General veterinary consultation",
    "price": 10000,
    "duration": 45
  },
  {
    "id": 3,
    "name": "Grooming",
    "description": "Pet grooming services",
    "price": 15000,
    "duration": 60
  }
]
```

**Implementation Notes**:
- Public endpoint (no authentication required)
- Return all available services
- Frontend uses: Vaccination, Consultation, Grooming, Surgery, Deworming, Dental Care

---

## Order Endpoints

### 26. Create Order
**Endpoint**: `POST /orders`

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "name": "John Doe",
  "phone": "+237699123456",
  "address": "Akwa, Douala",
  "notes": "Optional delivery instructions"
}
```

**Response**:
```json
{
  "id": 1,
  "order_code": "ORD-001",
  "total_amount": 50000,
  "status": "PENDING",
  "phone": "+237699123456",
  "delivery_address": "Akwa, Douala",
  "created_at": "2026-06-20T10:00:00Z",
  "userId": 1
}
```

**Implementation Notes**:
- Require authentication
- Cart items are retrieved from the authenticated user's cart on the server
- Calculate total amount from cart items
- Generate unique order code
- Set initial status to "PENDING"
- Associate with authenticated user
- Clear cart after successful order creation
- Notes field is optional

---

### 27. Get All Orders
**Endpoint**: `GET /orders`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
[
  {
    "id": 1,
    "order_code": "ORD-001",
    "total_amount": 50000,
    "status": "PENDING",
    "phone": "+237699123456",
    "delivery_address": "Akwa, Douala",
    "created_at": "2026-06-20T10:00:00Z"
  }
]
```

**Implementation Notes**:
- Require authentication
- Return only orders for authenticated user (client role)
- For admin/clinic roles, return all relevant orders
- Sort by creation date descending

---

### 28. Get Order by ID
**Endpoint**: `GET /orders/:id`

**URL Parameter**:
- `id`: Order ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": 1,
  "order_code": "ORD-001",
  "total_amount": 50000,
  "status": "PENDING",
  "phone": "+237699123456",
  "delivery_address": "Akwa, Douala",
  "created_at": "2026-06-20T10:00:00Z",
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "price": 25000,
      "product": {
        "id": 1,
        "name": "Premium Dog Food",
        "image": "https://example.com/dogfood.jpg"
      }
    }
  ]
}
```

**Implementation Notes**:
- Require authentication
- Return order only if belongs to authenticated user
- Include order items with product details
- Return 404 if not found or unauthorized

---

## Vet/Clinic Endpoints

### 29. Get All Clinics
**Endpoint**: `GET /clinics`

**Response**:
```json
[
  {
    "id": 1,
    "name": "VetCare Douala Akwa",
    "address": "Akwa, Douala",
    "veterinarians": 4,
    "rating": 4.8
  },
  {
    "id": 2,
    "name": "Animal Health Clinic",
    "address": "Bonamoussadi, Douala",
    "veterinarians": 3,
    "rating": 4.9
  }
]
```

**Implementation Notes**:
- Public endpoint (no authentication required)
- Return all active clinics
- Include summary info: name, address, vet count, rating
- Support search/filter by name

---

### 30. Get Clinic Details
**Endpoint**: `GET /clinics/:id`

**URL Parameter**:
- `id`: Clinic ID

**Response**:
```json
{
  "id": 1,
  "name": "VetCare Douala Akwa",
  "address": "Akwa, Douala",
  "phone": "+237699123456",
  "veterinarians": [
    {
      "id": 1,
      "name": "Dr. Michael Johnson",
      "specialty": "General Practice",
      "rating": 4.9,
      "availableSlots": ["09:00", "10:00", "11:00", "14:00"]
    },
    {
      "id": 2,
      "name": "Dr. Sarah Williams",
      "specialty": "Surgery",
      "rating": 4.8,
      "availableSlots": ["08:30", "10:30", "13:00"]
    }
  ]
}
```

**Implementation Notes**:
- Public endpoint (no authentication required)
- Return detailed clinic information
- Include all veterinarians with their specialties and available time slots
- Available slots should be dynamic based on appointments
- Return 404 if clinic not found

---

## Review Endpoints

### 31. Get Clinic Reviews
**Endpoint**: `GET /reviews/clinic/:id`

**URL Parameter**:
- `id`: Clinic ID

**Response**:
```json
[
  {
    "id": 1,
    "author": "Sarah M.",
    "rating": 5,
    "comment": "Excellent care and friendly staff.",
    "created_at": "2026-06-15T10:00:00Z"
  },
  {
    "id": 2,
    "author": "John T.",
    "rating": 4,
    "comment": "Easy booking process and professional service.",
    "created_at": "2026-06-14T10:00:00Z"
  }
]
```

**Implementation Notes**:
- Public endpoint (no authentication required)
- Return reviews for specified clinic
- Sort by creation date descending
- Include author name (can be anonymized)

---

### 32. Create Clinic Review
**Endpoint**: `POST /reviews`

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "clinicId": 1,
  "rating": 5,
  "comment": "Excellent care and friendly staff."
}
```

**Response**:
```json
{
  "id": 1,
  "clinicId": 1,
  "author": "John Doe",
  "rating": 5,
  "comment": "Excellent care and friendly staff.",
  "created_at": "2026-06-15T10:00:00Z",
  "userId": 1
}
```

**Implementation Notes**:
- Require authentication
- User can only review clinics they have visited (optional validation)
- Rating should be 1-5
- Associate with authenticated user
- Author name can be user's full name or anonymized

---

## Clinic-Specific Endpoints

### 33. Get Clinic Dashboard Stats
**Endpoint**: `GET /clinic/dashboard`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "totalAppointments": 150,
  "pendingAppointments": 12,
  "completedAppointments": 130,
  "totalOrders": 85,
  "pendingOrders": 8,
  "completedOrders": 75,
  "totalRevenue": 2500000,
  "averageRating": 4.7
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Return statistics for the authenticated clinic
- Calculate totals based on clinic's appointments and orders
- Revenue should be from completed orders

---

### 34. Get Clinic Appointments
**Endpoint**: `GET /clinic/appointments`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
[
  {
    "id": 1,
    "appointmentDate": "2026-06-20",
    "PrefferedPeriod": "morning",
    "petType": "Dog",
    "breed": "Golden Retriever",
    "services": ["Vaccination", "Consultation"],
    "status": "Pending",
    "user": {
      "name": "John Doe",
      "phone": "+237699123456"
    }
  }
]
```

**Implementation Notes**:
- Require authentication with clinic role
- Return only appointments for the authenticated clinic
- Include user contact information
- Support filtering by status, date range
- Sort by appointment date ascending

---

### 35. Approve Appointment
**Endpoint**: `PATCH /clinic/appointments/:id/approve`

**URL Parameter**:
- `id`: Appointment ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": 1,
  "status": "Approved",
  "message": "Appointment approved successfully"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Update only if appointment belongs to authenticated clinic
- Change status to "Approved"
- Send notification to user
- Return 404 if not found or unauthorized

---

### 36. Cancel Appointment
**Endpoint**: `PATCH /clinic/appointments/:id/cancel`

**URL Parameter**:
- `id`: Appointment ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": 1,
  "status": "Cancelled",
  "message": "Appointment cancelled successfully"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Update only if appointment belongs to authenticated clinic
- Change status to "Cancelled"
- Send notification to user
- Return 404 if not found or unauthorized

---

### 37. Complete Appointment
**Endpoint**: `PATCH /clinic/appointments/:id/complete`

**URL Parameter**:
- `id`: Appointment ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": 1,
  "status": "Completed",
  "message": "Appointment completed successfully"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Update only if appointment belongs to authenticated clinic
- Change status to "Completed"
- Send notification to user
- Return 404 if not found or unauthorized

---

### 38. Get Clinic Orders
**Endpoint**: `GET /orders` (Clinic context)

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
[
  {
    "id": 1,
    "order_code": "ORD-001",
    "total_amount": 25000,
    "status": "PENDING",
    "phone": "699112233",
    "delivery_address": "Akwa, Douala",
    "created_at": "2026-06-20"
  }
]
```

**Implementation Notes**:
- Require authentication with clinic role
- Return orders for products from this clinic
- Sort by creation date descending
- Support filtering by status

---

### 39. Update Order Status
**Endpoint**: `PATCH /orders/:id/status`

**URL Parameter**:
- `id`: Order ID

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "status": "PROCESSING"
}
```

**Response**:
```json
{
  "id": 1,
  "status": "PROCESSING",
  "message": "Order status updated successfully"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Update only if order belongs to clinic's products
- Valid statuses: PENDING, PROCESSING, COMPLETED, CANCELLED
- Send notification to user on status change
- Return 404 if not found or unauthorized

---

### 40. Delete Order
**Endpoint**: `DELETE /orders/:id`

**URL Parameter**:
- `id`: Order ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "message": "Order deleted successfully"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Delete only if order belongs to clinic's products
- Soft delete recommended
- Return 404 if not found or unauthorized

---

### 41. Get Clinic Products
**Endpoint**: `GET /clinic/products` (or `/products` filtered by clinic)

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
[
  {
    "id": 1,
    "name": "Premium Dog Food",
    "category": "Nutrition",
    "price": 12000,
    "stock": 24,
    "image_url": "https://placehold.co/600x400",
    "is_active": true,
    "description": "High quality nutrition."
  }
]
```

**Implementation Notes**:
- Require authentication with clinic role
- Return only products for the authenticated clinic
- Include stock information
- Support filtering by category, active status

---

### 42. Create Product
**Endpoint**: `POST /clinic/products` (or `/products`)

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "name": "Premium Dog Food",
  "category": "Nutrition",
  "price": 12000,
  "stock": 24,
  "image_url": "https://placehold.co/600x400",
  "is_active": true,
  "description": "High quality nutrition."
}
```

**Response**:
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
  "clinicId": 1,
  "createdAt": "2026-06-20T10:00:00Z"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Associate with authenticated clinic
- Validate all fields
- Handle image upload if provided
- Set is_active to true by default

---

### 43. Update Product
**Endpoint**: `PUT /clinic/products/:id` (or `/products/:id`)

**URL Parameter**:
- `id`: Product ID

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "name": "Premium Dog Food",
  "category": "Nutrition",
  "price": 13000,
  "stock": 20,
  "image_url": "https://placehold.co/600x400",
  "is_active": true,
  "description": "High quality nutrition."
}
```

**Response**:
```json
{
  "id": 1,
  "name": "Premium Dog Food",
  "category": "Nutrition",
  "price": 13000,
  "stock": 20,
  "image_url": "https://placehold.co/600x400",
  "is_active": true,
  "description": "High quality nutrition.",
  "updatedAt": "2026-06-20T11:00:00Z"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Update only if product belongs to authenticated clinic
- Validate all fields
- Support partial updates
- Return 404 if not found or unauthorized

---

### 44. Delete Product
**Endpoint**: `DELETE /clinic/products/:id` (or `/products/:id`)

**URL Parameter**:
- `id`: Product ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "message": "Product deleted successfully"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Delete only if product belongs to authenticated clinic
- Soft delete recommended (set is_active to false or deleted_at timestamp)
- Return 404 if not found or unauthorized

---

### 45. Get Clinic Reviews
**Endpoint**: `GET /reviews` (Clinic context)

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
[
  {
    "id": 1,
    "customer_name": "Maurice N.",
    "rating": 5,
    "comment": "Excellent service. The veterinarian was very professional and my dog recovered quickly.",
    "created_at": "2026-06-15",
    "is_visible": true
  }
]
```

**Implementation Notes**:
- Require authentication with clinic role
- Return reviews for the authenticated clinic
- Include visibility flag (is_visible)
- Support filtering by visibility status
- Sort by creation date descending

---

### 46. Get Review by ID
**Endpoint**: `GET /reviews/:id`

**URL Parameter**:
- `id`: Review ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": 1,
  "customer_name": "Maurice N.",
  "rating": 5,
  "comment": "Excellent service. The veterinarian was very professional and my dog recovered quickly.",
  "created_at": "2026-06-15",
  "is_visible": true
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Return review only if belongs to authenticated clinic
- Return 404 if not found or unauthorized

---

### 47. Hide Review
**Endpoint**: `PATCH /reviews/:id/hide`

**URL Parameter**:
- `id`: Review ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": 1,
  "is_visible": false,
  "message": "Review hidden successfully"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Update only if review belongs to authenticated clinic
- Set is_visible to false
- Return 404 if not found or unauthorized

---

### 48. Show Review
**Endpoint**: `PATCH /reviews/:id/show`

**URL Parameter**:
- `id`: Review ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": 1,
  "is_visible": true,
  "message": "Review shown successfully"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Update only if review belongs to authenticated clinic
- Set is_visible to true
- Return 404 if not found or unauthorized

---

### 49. Delete Review
**Endpoint**: `DELETE /reviews/:id`

**URL Parameter**:
- `id`: Review ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "message": "Review deleted successfully"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Delete only if review belongs to authenticated clinic
- Soft delete recommended
- Return 404 if not found or unauthorized

---

### 50. Get Clinic Settings
**Endpoint**: `GET /clinic/settings`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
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

**Implementation Notes**:
- Require authentication with clinic role
- Return settings for the authenticated clinic
- Include business hours, notification preferences
- Return 404 if clinic not found

---

### 51. Update Clinic Settings
**Endpoint**: `PUT /clinic/settings`

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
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

**Response**:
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
  "notify_low_stock": true,
  "updatedAt": "2026-06-20T11:00:00Z"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Update settings for the authenticated clinic
- Validate all fields
- Handle logo upload if provided
- Return 404 if clinic not found

---

### 52. Change Clinic Password
**Endpoint**: `PUT /clinic/change-password`

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "current_password": "oldpassword123",
  "new_password": "newpassword123",
  "new_password_confirmation": "newpassword123"
}
```

**Response**:
```json
{
  "message": "Password changed successfully"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Validate current password
- Validate new password match
- Validate new password strength (min 8 characters)
- Hash new password before storing
- Invalidate current token (optional, force re-login)

---

### 53. Get Account Settings
**Endpoint**: `GET /users/profile`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": 1,
  "name": "Clinic Manager",
  "email": "manager@clinic.com",
  "profile_image_url": ""
}
```

**Implementation Notes**:
- Require authentication
- Return profile for authenticated user
- Works for all roles (client, admin, clinic)

---

### 54. Update Account Settings
**Endpoint**: `PUT /users/profile`

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "name": "Clinic Manager",
  "email": "manager@clinic.com",
  "profile_image_url": ""
}
```

**Response**:
```json
{
  "id": 1,
  "name": "Clinic Manager",
  "email": "manager@clinic.com",
  "profile_image_url": "",
  "updatedAt": "2026-06-20T11:00:00Z"
}
```

**Implementation Notes**:
- Require authentication
- Update profile for authenticated user
- Validate email uniqueness
- Handle profile image upload if provided
- Works for all roles (client, admin, clinic)

---

### 55. Get Veterinarians
**Endpoint**: `GET /clinic/veterinarians`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
[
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
    "bio": "Experienced veterinarian specializing in preventive care."
  }
]
```

**Implementation Notes**:
- Require authentication with clinic role
- Return veterinarians for the authenticated clinic
- Include availability status
- Include rating (calculated from reviews)

---

### 56. Create Veterinarian
**Endpoint**: `POST /clinic/veterinarians`

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "first_name": "Michael",
  "last_name": "Johnson",
  "specialty": "General Practice",
  "years_experience": 8,
  "phone": "+237699123456",
  "is_available": true,
  "image_url": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
  "bio": "Experienced veterinarian specializing in preventive care."
}
```

**Response**:
```json
{
  "id": 1,
  "first_name": "Michael",
  "last_name": "Johnson",
  "specialty": "General Practice",
  "years_experience": 8,
  "phone": "+237699123456",
  "rating": 0,
  "is_available": true,
  "image_url": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
  "bio": "Experienced veterinarian specializing in preventive care.",
  "clinicId": 1,
  "createdAt": "2026-06-20T10:00:00Z"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Associate with authenticated clinic
- Validate all fields
- Handle image upload if provided
- Set initial rating to 0

---

### 57. Update Veterinarian
**Endpoint**: `PUT /clinic/veterinarians/:id`

**URL Parameter**:
- `id`: Veterinarian ID

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "first_name": "Michael",
  "last_name": "Johnson",
  "specialty": "General Practice",
  "years_experience": 9,
  "phone": "+237699123456",
  "is_available": true,
  "image_url": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
  "bio": "Experienced veterinarian specializing in preventive care."
}
```

**Response**:
```json
{
  "id": 1,
  "first_name": "Michael",
  "last_name": "Johnson",
  "specialty": "General Practice",
  "years_experience": 9,
  "phone": "+237699123456",
  "rating": 4.8,
  "is_available": true,
  "image_url": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
  "bio": "Experienced veterinarian specializing in preventive care.",
  "updatedAt": "2026-06-20T11:00:00Z"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Update only if veterinarian belongs to authenticated clinic
- Validate all fields
- Support partial updates
- Return 404 if not found or unauthorized

---

### 58. Delete Veterinarian
**Endpoint**: `DELETE /clinic/veterinarians/:id`

**URL Parameter**:
- `id`: Veterinarian ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "message": "Veterinarian deleted successfully"
}
```

**Implementation Notes**:
- Require authentication with clinic role
- Delete only if veterinarian belongs to authenticated clinic
- Soft delete recommended (set is_active to false or deleted_at timestamp)
- Check if veterinarian has upcoming appointments before deletion
- Return 404 if not found or unauthorized

---

## Shop Endpoints

### 20. Get All Products
**Endpoint**: `GET /products`

**Response**:
```json
[
  {
    "id": 1,
    "name": "Premium Dog Food",
    "description": "High-quality dog food for adult dogs",
    "price": 25000,
    "stock": 50,
    "categoryId": 1,
    "image": "https://example.com/dogfood.jpg"
  }
]
```

**Implementation Notes**:
- Public endpoint (no authentication required)
- Return all available products
- Support filtering by category
- Include stock information

---

### 21. Get Product by ID
**Endpoint**: `GET /products/:id`

**URL Parameter**:
- `id`: Product ID

**Response**:
```json
{
  "id": 1,
  "name": "Premium Dog Food",
  "description": "High-quality dog food for adult dogs",
  "price": 25000,
  "stock": 50,
  "categoryId": 1,
  "image": "https://example.com/dogfood.jpg"
}
```

**Implementation Notes**:
- Public endpoint (no authentication required)
- Return product details
- Return 404 if not found

---

### 22. Get Product Categories
**Endpoint**: `GET /product-categories`

**Response**:
```json
[
  {
    "id": 1,
    "name": "Dog Food",
    "description": "Food products for dogs"
  },
  {
    "id": 2,
    "name": "Cat Food",
    "description": "Food products for cats"
  }
]
```

**Implementation Notes**:
- Public endpoint (no authentication required)
- Return all product categories

---

## Cart Endpoints

### 23. Get Cart
**Endpoint**: `GET /cart`

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
[
  {
    "id": 1,
    "productId": 1,
    "quantity": 2,
    "product": {
      "id": 1,
      "name": "Premium Dog Food",
      "price": 25000,
      "image": "https://example.com/dogfood.jpg"
    }
  }
]
```

**Implementation Notes**:
- Require authentication
- Return cart items for authenticated user
- Include product details
- Calculate total price

---

### 24. Add to Cart
**Endpoint**: `POST /cart`

**Headers**:
- `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "productId": 1,
  "quantity": 2
}
```

**Response**:
```json
{
  "id": 1,
  "productId": 1,
  "quantity": 2,
  "product": {
    "id": 1,
    "name": "Premium Dog Food",
    "price": 25000,
    "image": "https://example.com/dogfood.jpg"
  }
}
```

**Implementation Notes**:
- Require authentication
- Check product availability
- If product already in cart, update quantity
- Validate quantity > 0
- Check stock availability

---

### 25. Remove from Cart
**Endpoint**: `DELETE /cart/:id`

**URL Parameter**:
- `id`: Cart item ID

**Headers**:
- `Authorization: Bearer <token>`

**Response**:
```json
{
  "message": "Item removed from cart"
}
```

**Implementation Notes**:
- Require authentication
- Remove only if cart item belongs to authenticated user
- Return 404 if not found or unauthorized

---

## Authentication & Authorization

### JWT Token Structure
The frontend expects JWT tokens with the following claims:
```json
{
  "sub": "user_id",
  "username": "johndoe",
  "role": "client",
  "iat": 1234567890,
  "exp": 1234567890
}
```

### Authorization Headers
All protected endpoints require:
```
Authorization: Bearer <jwt_token>
```

### Role-Based Access Control
- **client**: Can manage own pets, appointments, notifications
- **admin**: Can manage clinics, users, view all appointments
- **clinic**: Can manage own clinic, appointments, products, services

### Token Storage
Frontend stores tokens in localStorage:
- Key: `auth_token`
- User data: `user`

---

## CORS Configuration

### Required CORS Headers
Your backend must allow CORS from the frontend origin:

```javascript
// Example for Express.js
app.use(cors({
  origin: 'http://localhost:5173', // Vite dev server
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

### Important Notes
- Allow credentials if using cookies
- Include all HTTP methods used
- Include Authorization header in allowed headers
- Update origin for production

---

## Database Schema Recommendations

### Users Table
```sql
- id (primary key)
- fullName
- username (unique)
- email (unique)
- password (hashed)
- role (client/admin/clinic)
- createdAt
- updatedAt
```

### Pets Table
```sql
- id (primary key)
- userId (foreign key)
- name
- type (Dog/Cat/Rabbit/Bird)
- breed
- age
- weight
- gender (Male/Female)
- color
- notes
- image
- createdAt
- updatedAt
- deletedAt (soft delete)
```

### Appointments Table
```sql
- id (primary key)
- userId (foreign key)
- centerId (foreign key)
- appointmentDate
- PrefferedPeriod (morning/afternoon)
- petType
- breed
- age
- weight
- services (JSON or separate table)
- notes
- status (Pending/Approved/Cancelled/Completed)
- createdAt
- updatedAt
```

### Centers Table
```sql
- id (primary key)
- name
- address
- contact
- email
- hours
- createdAt
- updatedAt
```

### Notifications Table
```sql
- id (primary key)
- userId (foreign key)
- title
- message
- isRead (boolean)
- CreatedAt
```

### Products Table
```sql
- id (primary key)
- name
- description
- price
- stock
- categoryId (foreign key)
- image
- clinicId (foreign key)
- is_active (boolean)
- createdAt
- updatedAt
```

### Orders Table
```sql
- id (primary key)
- order_code (unique)
- userId (foreign key)
- total_amount
- status (PENDING/PROCESSING/COMPLETED/CANCELLED)
- phone
- delivery_address
- payment_method
- createdAt
- updatedAt
```

### Order Items Table
```sql
- id (primary key)
- orderId (foreign key)
- productId (foreign key)
- quantity
- price
- createdAt
```

### Clinics Table
```sql
- id (primary key)
- name
- address
- phone
- email
- description
- city
- logo_url
- opening_time
- closing_time
- appointment_duration
- rating (calculated)
- createdAt
- updatedAt
```

### Veterinarians Table
```sql
- id (primary key)
- clinicId (foreign key)
- first_name
- last_name
- specialty
- years_experience
- phone
- rating (calculated)
- is_available (boolean)
- image_url
- bio
- createdAt
- updatedAt
- deletedAt (soft delete)
```

### Reviews Table
```sql
- id (primary key)
- clinicId (foreign key)
- userId (foreign key)
- customer_name
- rating (1-5)
- comment
- is_visible (boolean)
- createdAt
- updatedAt
```

### Clinic Settings Table
```sql
- id (primary key)
- clinicId (foreign key)
- name
- description
- phone
- email
- address
- city
- logo_url
- opening_time
- closing_time
- appointment_duration
- notify_appointments (boolean)
- notify_orders (boolean)
- notify_reviews (boolean)
- notify_low_stock (boolean)
- updatedAt
```

### Cart Table
```sql
- id (primary key)
- userId (foreign key)
- productId (foreign key)
- quantity
- createdAt
- updatedAt
```

---

## Error Handling

### Standard Error Codes
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (wrong role/permissions)
- `404` - Not Found
- `409` - Conflict (duplicate resource)
- `500` - Internal Server Error

### Error Response Format
```json
{
  "message": "Error description",
  "errors": {
    "field": "Validation error message"
  }
}
```

---

## Implementation Priority

### Phase 1: Core Authentication (High Priority)
1. Login endpoint
2. Register endpoint
3. JWT token generation/validation
4. CORS configuration
5. User model and database

### Phase 2: Pet Management (High Priority)
1. Get all pets
2. Create pet
3. Get pet by ID
4. Update pet
5. Delete pet
6. Pet categories

### Phase 3: Appointments (High Priority)
1. Get availability
2. Create appointment
3. Get all appointments
4. Get upcoming appointment
5. Center management

### Phase 4: Notifications (Medium Priority)
1. Get notifications
2. Mark as read
3. Mark all as read

### Phase 5: Services & Shop (Medium Priority)
1. Get services
2. Get products
3. Get product categories
4. Cart endpoints

### Phase 6: Password Reset (Medium Priority)
1. Forgot password
2. Reset password

### Phase 7: Clinic Features (High Priority)
1. Clinic dashboard stats endpoint
2. Clinic appointment management (approve, cancel, complete)
3. Clinic order management
4. Clinic product management (CRUD)
5. Clinic review management (hide, show, delete)
6. Clinic veterinarian management (CRUD)
7. Clinic settings management
8. Account settings management

### Phase 8: Admin Features (Low Priority)
1. Admin dashboard endpoints
2. Clinic management endpoints
3. User management endpoints
4. Reports

---

## Testing Recommendations

### Manual Testing
1. Use Postman or similar tool to test each endpoint
2. Test authentication flow (login → protected endpoint)
3. Test error scenarios (invalid token, missing fields)
4. Test CORS configuration

### Integration Testing
1. Test with actual frontend
2. Verify data persistence
3. Test error handling in UI
4. Test loading states

### Security Testing
1. Test SQL injection protection
2. Test XSS protection
3. Test token expiration
4. Test role-based access control

---

## Deployment Considerations

### Environment Variables
- `API_URL`: Base URL for frontend
- `JWT_SECRET`: Secret for token signing
- `DB_CONNECTION`: Database connection string
- `CORS_ORIGIN`: Allowed frontend origin

### Production Setup
1. Use HTTPS
2. Set secure cookie flags
3. Implement rate limiting
4. Set up logging
5. Configure backup strategy
6. Use environment-specific configurations

---

## Support & Contact

If you have questions about the frontend implementation or need clarification on any endpoint:
- Refer to `FENDEND_SUMMARY.md` for frontend details
- Check API files in `frontend/src/api/` for exact implementations
- Review page components in `frontend/src/pages/` for usage examples

---

## Implementation Summary

### Frontend Readiness: 85% Complete

**Overall Status**: The frontend is nearly complete with most features implemented. The backend needs to implement approximately 58 API endpoints across 3 phases.

### What's Ready for Backend (Frontend Complete)

#### Phase 1 - MVP Features (31 endpoints - Frontend 100% Ready)
- ✅ Authentication (4 endpoints) - All auth pages implemented
- ✅ Pet Management (6 endpoints) - Full CRUD with UI
- ✅ Appointments (4 endpoints) - Booking and history implemented
- ✅ Notifications (3 endpoints) - Read/unread system implemented
- ✅ Centers/Clinics (2 endpoints) - Public listing and details
- ✅ Shop/E-commerce (9 endpoints) - Full shopping experience implemented
- ✅ Services (1 endpoint) - Services listing implemented
- ✅ Reviews (2 endpoints) - Public review system implemented

**Backend Action Required**: Implement these 31 endpoints immediately to enable the core application functionality.

#### Phase 2 - Clinic Dashboard (25 endpoints - Frontend 87.5% Ready)
- ⚠️ Clinic Dashboard (1 endpoint) - UI implemented, needs backend
- ⚠️ Clinic Appointments (4 endpoints) - UI implemented with mock data
- ⚠️ Clinic Orders (3 endpoints) - UI implemented with mock data
- ⚠️ Clinic Products (4 endpoints) - UI implemented with mock data
- ⚠️ Clinic Reviews (5 endpoints) - UI implemented with mock data
- ⚠️ Clinic Veterinarians (4 endpoints) - UI implemented with mock data
- ⚠️ Clinic Settings (4 endpoints) - UI implemented with mock data
- ❌ Services Management (0 endpoints) - Page not implemented (0 bytes)

**Backend Action Required**: Implement these 25 endpoints to enable clinic dashboard functionality. Replace mock data in frontend with real API calls.

#### Phase 3 - Admin Dashboard (Low Priority - Frontend 16.7% Ready)
- ⚠️ Admin Dashboard (1 endpoint) - UI implemented
- ❌ Admin Appointments (1 endpoint) - Page not implemented (0 bytes)
- ❌ Admin Orders (1 endpoint) - Page not implemented (0 bytes)
- ❌ Admin Clinics (4 endpoints) - Page not implemented (0 bytes)
- ❌ Admin Users (3 endpoints) - Page not implemented (0 bytes)
- ❌ Admin Reports (3+ endpoints) - Page not implemented (0 bytes)

**Backend Action Required**: Low priority. Frontend pages need to be implemented first before backend endpoints are useful.

### Frontend Pages Still Needing Implementation

**Admin Module** (5 pages empty):
1. AppointmentsMonitoring.jsx (0 bytes)
2. ClinicManagement.jsx (0 bytes)
3. OrdersMonitoring.jsx (0 bytes)
4. UserManagement.jsx (0 bytes)
5. Reports.jsx (0 bytes)

**Clinic Module** (1 page empty):
1. ServicesManagement.jsx (0 bytes)

### Backend Implementation Roadmap

#### Week 1: Core MVP (Phase 1)
- Days 1-2: Authentication endpoints (JWT implementation)
- Days 3-4: Pet management endpoints
- Days 5-7: Appointment and notification endpoints

#### Week 2: Shop & Public Features (Phase 1 continued)
- Days 1-3: Shop/e-commerce endpoints (cart, orders, products)
- Days 4-5: Center/Clinic public endpoints
- Days 6-7: Services and reviews endpoints

#### Week 3: Clinic Dashboard (Phase 2)
- Days 1-2: Clinic dashboard and settings
- Days 3-4: Clinic appointment management
- Days 5-7: Clinic products, reviews, veterinarians

#### Week 4: Admin Dashboard (Phase 3 - Optional)
- Implement admin pages in frontend first, then backend endpoints

### Key Notes for Backend Team

1. **Authentication**: Use JWT tokens with Bearer authorization. Store user role in token for RBAC.
2. **CORS**: Must allow requests from frontend origin (configure in backend).
3. **Response Format**: Consistent JSON responses with data/message structure.
4. **Error Handling**: Standard error codes (400, 401, 403, 404, 500) with descriptive messages.
5. **Database**: Recommended tables documented in Database Schema section.
6. **Mock Data**: Clinic dashboard currently uses mock data - replace with real API calls once endpoints are ready.
7. **Shop Orders**: Cart items are retrieved from server on order creation, not sent in payload.

### Testing Checklist

Before deploying to production:
- [ ] All Phase 1 endpoints implemented and tested
- [ ] Authentication flow working (login → protected routes)
- [ ] Pet CRUD operations working
- [ ] Appointment booking flow working
- [ ] Shop checkout flow working
- [ ] Cart management working
- [ ] Notifications working
- [ ] CORS configured correctly
- [ ] Error handling tested
- [ ] Database relationships validated

---

## Quick Start Checklist

- [ ] Set up backend server framework
- [ ] Configure database
- [ ] Implement JWT authentication
- [ ] Configure CORS
- [ ] Implement login endpoint
- [ ] Implement register endpoint
- [ ] Test authentication flow
- [ ] Implement pet endpoints
- [ ] Implement appointment endpoints
- [ ] Implement center endpoints
- [ ] Implement notification endpoints
- [ ] Test with frontend
- [ ] Implement remaining endpoints
- [ ] Add error handling
- [ ] Add validation
- [ ] Deploy to staging
- [ ] Deploy to production
