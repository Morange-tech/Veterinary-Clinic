# 📑 API Contract & Technical Specifications — Pet Shop Module

To ensure the React frontend client integrates flawlessly without errors, the Laravel REST API backend must adhere strictly to the following endpoints, HTTP verbs, database integrity criteria, and payload parameters.

---

## 🔐 1. Authentication, Security & Isolation
*   **Token Protection**: All endpoints below must strictly enforce the Laravel Sanctum protection layer (`middleware('auth:sanctum')`).
*   **Data Scoping**: Every database execution against `cart_items` or `orders` queries must be strictly isolated to the currently authenticated token owner: `Auth::user()->id`. Under no circumstances should a user be able to pull, modify, or clear entries belonging to a different customer ID.

---

## 🛒 2. Cart Architecture (`/api/cart`)

### A. Get Active Cart
*   **Endpoint**: `GET /api/cart`
*   **Database Join**: Implement eager loading (`with('product')`) to prevent N+1 overhead queries.
*   **Schema Mapping**: The frontend requires a flattened dictionary array utilizing **camelCase** serialization.
*   **JSON Response Payload**:
    ```json
    {
      "status": "success",
      "data": [
        {
          "id": 28, 
          "productId": 1,
          "name": "Premium Dog Food",
          "image": "products/dog-food.png",
          "price": 29.99,
          "stock": 93,
          "quantity": 2
        }
      ]
    }
    ```
*   **Reseed Resilience**: If an entry exists in `cart_items` but the referenced `product_id` is missing or deleted from the `products` table, the server must automatically purge the orphan line and return a valid clean array instead of crashing with a `500` or `404` exception.

### B. Add Item or Mutate Quantities
*   **Endpoint**: `POST /api/cart`
*   **Request Payload**:
    ```json
    {
      "productId": 1,
      "quantity": 1
    }
    ```
*   **Server Logic**: If the `productId` already exists within the user's `cart_items` row, the server must evaluate the absolute setting or increment appropriately while making sure not to yield duplicated record arrays.

### C. Standard Quantity Modification Endpoint
*   **Endpoint**: `PUT` or `PATCH` on `/api/cart/{id}` *(where `{id}` represents the local cart row identifier).*
*   **Request Payload**:
    ```json
    {
      "quantity": 5
    }
    ```
*   **Crucial Rule**: The endpoint must officially catch and support `PUT`/`PATCH` actions. Returning a `405 Method Not Allowed` on individual line modifications is prohibited.

### D. Wipe Out Cart
*   **Endpoint**: `DELETE /api/cart`
*   **Action**: Truncates all active item links associated with the authenticated profile handle.

---

## 📦 3. Checkout & Order Mechanics (`/api/orders`)

### A. Place Order Execution
*   **Endpoint**: `POST /api/orders`
*   **Request Payload**:
    ```json
    {
      "name": "ekane",
      "phone": "+237 677 123 456",
      "address": "Akwa, Douala",
      "notes": "Gate code 1234, call upon delivery"
    }
    ```
*   **Server Processing Pipeline**:
    1.  **Atomicity (`DB::transaction()`)**: Wrap the `orders` entry write and subsequent `order_items` splits into an isolated transaction loop. If a single item insert faults, throw back and abort immediately.
    2.  **Server Price Verification**: Unit prices, subtotals, and calculations must be pulled live from your server-side `products` schema table. Never calculate monetary values based on parameters fed directly from the React user layout.
    3.  **Stock Interception**: Assert that `products.stock >= quantity`. If violated, block the thread with a `422 Unprocessable Entity` state alongside a descriptive prompt: `{"message": "Maximum available stock reached for Premium Dog Food."}`.

### B. Order Listing Directory
*   **Endpoint**: `GET /api/orders`
*   **Action**: Return full historical indexes belonging to the authenticated token.

### C. Inspect Order Information Details
*   **Endpoint**: `GET /api/orders/{id}`
*   **Schema Mapping**: Unlike the cart setup, the orders sub-system requires uniform **snake_case** matching properties inside product lists to load successfully.
*   **JSON Response Payload**:
    ```json
    {
      "status": "success",
      "data": {
        "id": 5,
        "status": "pending",
        "subtotal": 59.98,
        "delivery_fee": 2500,
        "total": 6248,
        "phone": "+237 677 123 456",
        "address": "Akwa, Douala",
        "notes": "Gate code 1234, call upon delivery",
        "created_at": "2026-06-26T11:13:48.000000Z",
        "items": [
          {
            "id": 14,
            "product_id": 1,
            "name": "Premium Dog Food",
            "image": "products/dog-food.png",
            "quantity": 2,
            "unit_price": 29.99,
            "line_total": 59.98
          }
        ]
      }
    }
    ```
# 📑 API Adjustments & Technical Requirements (Pets & Appointments Modules)

To ensure the React frontend client integrates flawlessly without errors, the Laravel REST API backend must implement the following database schema modifications, endpoint parameters, and controller logic.

---

## 📅 1. Appointments: Include the `pet_id` Foreign Key in JSON Responses
*   **Current Issue**: The `GET /api/appointments` JSON payload only returns loose string metadata (such as `petType` and `breed`) but completely lacks the relational database identifier of the animal.
*   **Backend Requirement**: 
    1. Add a `pet_id` foreign key column to the `appointments` MySQL table referencing `pets.id`.
    2. Explicitly include `"pet_id"` as an integer in the appointment JSON response object.
*   **Why it matters**: This unique identifier is mandatory so the frontend client can reliably filter, map, and isolate the upcoming medical treatments or historical records for a specific animal without blending different pets together.

---

## 🎛️ 2. Appointments: Implement Status Filtering for Dashboard Segregation
*   **Current Issue**: Dashboard components are displaying identical data sets or returning empty responses because the API doesn't filter scheduling conditions at the database level.
*   **Backend Requirement**:
    *   **Upcoming Endpoint (`GET /api/appointments/upcoming`)**: Must enforce a strict SQL query filter: `WHERE status = 'Pending'` (and conditionally sort by date) to return only future visits.
    *   **History Endpoint (`GET /api/appointments`)**: Must filter out active or pending slots by enforcing a query filter: `WHERE status != 'Pending'` (e.g., `Completed`, `Cancelled`) so this table acts as a true historical treatment log.

---

## 🐾 3. Pets: Update Image Upload Validation (Switch from String to File)
*   **Current Issue**: The React multi-part profile form now transmits raw binary file blobs wrapped inside an asynchronous `FormData` object. The Laravel validator currently rejects the submission with a validation error: `"The image field must be a string."`
*   **Backend Requirement**:
    1. In the `PetController.php` request validation rules (both for `store` and `update` methods), alter the schema check from `'image' => 'nullable|string'` to:
       ```php
       'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
       ```
    2. Update the controller file system logic to intercept the multipart stream, upload it safely to the local disk disk, and write the generated path string to the database:
       ```php
       if (\$request->hasFile('image')) {
           path = request->file('image')->store('pets', 'public');
           // Save \$path into the image column
       }
       ```
    3. Ensure that `php artisan storage:link` has been successfully executed on the local production environment so that file paths are publicly accessible by the client app via URLs.
