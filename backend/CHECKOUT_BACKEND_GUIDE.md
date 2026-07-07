# Checkout Backend Guide

This guide describes the server-side requirements for the checkout and payment flow implemented in the frontend.

## Goals

- Ensure no unpaid orders are created.
- Verify payment and stock before order creation.
- Keep the payment system modular and replaceable.
- Provide a clean backend contract for Mobile Money and card payments.

## Expected API contract

### 1. Payment initiation endpoint

The frontend should not create the order until payment is confirmed. The backend should expose a payment initiation flow.

Suggested endpoint:
- `POST /api/payments/initiate`

Request payload:
- `payment_method` — `mobile` or `card`
- `amount` — total amount in FCFA
- `payment_phone` — mobile number for mobile money
- `payment_provider` — `mtn` or `orange` if available
- `card_details` — optional card payload or token
- `customer_id` or `customer_email` — if authenticated user exists
- `metadata` — optional order/cart metadata

Response payload should include:
- `transaction_reference`
- `status` — `pending`
- `payment_request` — description for the front end
- `expires_at` — optional

### 2. Payment status polling endpoint

The frontend will poll for the payment result.

Suggested endpoint:
- `GET /api/payments/status?transaction_reference=...`

Response payload should include:
- `transaction_reference`
- `status` — one of `pending`, `successful`, `failed`, `cancelled`
- `payment_status` — `paid` or `failed`
- `payment_date`
- `payment_phone`
- `card_last4` — if card payment
- `message`

### 3. Order creation endpoint

The frontend should only call order creation after payment is confirmed.

Existing endpoint:
- `POST /api/orders`

Expected order payload from the frontend:
- `name`
- `phone`
- `email`
- `address`
- `notes`
- `payment_method`
- `payment_phone`
- `payment_provider`
- `payment_status`
- `payment_date`
- `transaction_reference`
- `subtotal`
- `delivery_fee`
- `total`
- `items` — array of:
  - `product_id`
  - `quantity`
  - `unit_price`
- `payment_meta` — optional fields like `card_last4`, `payment_request`

## Backend processing steps

### 1. Validate payload

- Ensure required delivery fields exist: `phone`, `address`.
- Ensure `payment_method` is `mobile` or `card`.
- Ensure `transaction_reference` is present.
- Ensure each item contains `product_id`, `quantity`, and `unit_price`.
- Optionally validate totals: `subtotal + delivery_fee === total`.

### 2. Verify payment

- Confirm the transaction reference with the payment provider or internal payment gateway.
- Accept only `successful` / `paid` payment statuses before creating an order.
- Reject if status is `pending`, `failed`, or `cancelled`.

### 3. Recheck stock and create order atomically

- For each cart item, verify current `product.stock >= quantity`.
- If any item is out of stock or quantity is too high, return an error.
- Use a database transaction to:
  - deduct stock from each product
  - create the `orders` row
  - create `order_items`
  - save payment metadata and transaction details
- If anything fails, roll back the transaction.

### 4. Post-order actions

- Send order confirmation email/SMS.
- Create notifications for admin or warehouse.
- Return a clean success response with order ID and order reference.

## Data model expectations

### Order
- `id`
- `order_code` or `order_number`
- `customer_name`
- `phone`
- `email`
- `address`
- `notes`
- `subtotal`
- `delivery_fee`
- `total`
- `payment_method`
- `payment_provider`
- `payment_phone`
- `transaction_reference`
- `payment_status`
- `payment_date`
- `status` — e.g. `pending`, `confirmed`, `fulfilled`
- `estimated_delivery`

### OrderItem
- `order_id`
- `product_id`
- `quantity`
- `unit_price`
- `line_total`

### Payment / Transaction
- `transaction_reference`
- `payment_method`
- `payment_provider`
- `payment_phone`
- `amount`
- `status`
- `payment_date`
- `card_last4`
- `metadata`

## Mobile Money integration notes

- Recognize MTN and Orange prefixes for Cameroon.
- Mobile Money payment initiation should trigger a push request to the user phone.
- The backend should wait for confirmation from MTN/Orange before approving the transaction.
- Use transaction reference values that are unique and traceable.

## Card payment integration notes

- Do not store raw card data in the backend.
- Use a PCI-compliant payment gateway or tokenization service.
- Accept only tokenized card authorization results on the backend.
- The frontend may send card details only if the backend immediately forwards them to a secure gateway.

## What still needs to be completed for production

1. Real payment gateway integration for MTN Mobile Money and Orange Money.
2. Server-side payment verification and final status polling.
3. Full backend order creation only after payment confirmation.
4. Atomic stock deduction and order + order item creation.
5. Webhook handling from payment providers for asynchronous updates.
6. Receipt generation and order tracking support.
7. Proper logging, retry handling, and monitoring for payment failures.
8. Secure handling of card payment data and gateway tokens.

## Recommended next backend endpoints

- `POST /api/payments/initiate`
- `GET /api/payments/status`
- `POST /api/orders`
- `GET /api/orders/{id}`

## Notes for frontend compatibility

- The frontend already expects `payment_method`, `payment_provider`, `payment_phone`, `transaction_reference`, `payment_status`, and `payment_date`.
- The backend should accept these fields and verify them before creating an order.
- Use consistent status values: `pending`, `successful`, `failed`, and `cancelled`.
