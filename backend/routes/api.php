<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CenterController;
use App\Http\Controllers\FeedbackController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\PetController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\VeterinarianController;
use Illuminate\Support\Facades\Route;

// Public auth routes
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);
});

// Public routes
Route::get('/centers', [CenterController::class, 'index']);
Route::get('/clinics', [CenterController::class, 'publicIndex']);
Route::get('/clinics/{center}', [CenterController::class, 'publicShow']);
Route::get('/services', [ServiceController::class, 'index']);
Route::get('/pet-categories', [PetController::class, 'categories']);
Route::get('/categories', [ProductController::class, 'categories']);
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{product}', [ProductController::class, 'show']);
Route::get('/products/{product}/related', [ProductController::class, 'related']);
Route::get('/reviews/clinic/{center}', [ReviewController::class, 'byClinic']);
Route::post('/feedbacks', [FeedbackController::class, 'store']);

// Authenticated routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    Route::get('/users/profile', [AuthController::class, 'profile']);
    Route::put('/users/profile', [AuthController::class, 'updateProfile']);

    Route::get('/pets', [PetController::class, 'index']);
    Route::get('/pets/{pet}', [PetController::class, 'show']);
    Route::post('/pets', [PetController::class, 'store']);
    Route::get('/pets/{pet}/appointments', [AppointmentController::class, 'petAppointments']);
    Route::match(['put', 'post'], '/pets/{pet}', [PetController::class, 'update']);
    Route::delete('/pets/{pet}', [PetController::class, 'destroy']);

    Route::get('/appointments/availability/{center}', [AppointmentController::class, 'availability']);
    Route::get('/appointments/upcoming', [AppointmentController::class, 'upcoming']);
    Route::get('/appointments', [AppointmentController::class, 'index']);
    Route::post('/appointments', [AppointmentController::class, 'store']);

    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::get('/notifications/recent', [NotificationController::class, 'recent']);
    Route::patch('/notifications/read-all', [NotificationController::class, 'markAllRead']);
    Route::patch('/notifications/{notification}/read', [NotificationController::class, 'markRead']);

    Route::get('/cart', [CartController::class, 'index']);
    Route::post('/cart', [CartController::class, 'store']);
    Route::delete('/cart', [CartController::class, 'clear']);
    Route::match(['put', 'patch'], '/cart/{cartItem}', [CartController::class, 'update']);
    Route::delete('/cart/{cartItem}', [CartController::class, 'destroy']);

    Route::post('/payments/initiate', [PaymentController::class, 'initiate']);
    Route::get('/payments/status', [PaymentController::class, 'status']);

    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/orders/{order}', [OrderController::class, 'show']);

    Route::post('/reviews', [ReviewController::class, 'store']);
});

// Clinic-only routes
Route::middleware(['auth:sanctum', 'role:clinic'])->group(function () {
    Route::get('/clinic/dashboard', [CenterController::class, 'clinicDashboard']);
    Route::get('/clinic/settings', [CenterController::class, 'clinicSettings']);
    Route::put('/clinic/settings', [CenterController::class, 'updateClinicSettings']);
    Route::put('/clinic/change-password', [AuthController::class, 'changePassword']);
    Route::get('/clinic/appointments', [AppointmentController::class, 'clinicIndex']);
    Route::get('/clinic/appointments/{appointment}', [AppointmentController::class, 'clinicShow']);
    Route::patch('/clinic/appointments/{appointment}/status', [AppointmentController::class, 'updateStatus']);
    Route::patch('/clinic/appointments/{appointment}/approve', [AppointmentController::class, 'approve']);
    Route::patch('/clinic/appointments/{appointment}/cancel', [AppointmentController::class, 'cancel']);
    Route::patch('/clinic/appointments/{appointment}/complete', [AppointmentController::class, 'complete']);

    Route::get('/clinic/veterinarians', [VeterinarianController::class, 'index']);
    Route::post('/clinic/veterinarians', [VeterinarianController::class, 'store']);
    Route::put('/clinic/veterinarians/{veterinarian}', [VeterinarianController::class, 'update']);
    Route::delete('/clinic/veterinarians/{veterinarian}', [VeterinarianController::class, 'destroy']);

    Route::get('/reviews', [ReviewController::class, 'clinicIndex']);
    Route::get('/reviews/{review}', [ReviewController::class, 'clinicShow']);
    Route::patch('/reviews/{review}/hide', [ReviewController::class, 'hide']);
    Route::patch('/reviews/{review}/show', [ReviewController::class, 'unhide']);
    Route::delete('/reviews/{review}', [ReviewController::class, 'destroy']);

    Route::get('/clinic/products', [ProductController::class, 'clinicIndex']);
    Route::post('/clinic/products', [ProductController::class, 'clinicStore']);
    Route::put('/clinic/products/{product}', [ProductController::class, 'clinicUpdate']);
    Route::delete('/clinic/products/{product}', [ProductController::class, 'clinicDestroy']);

    Route::get('/clinic/orders', [OrderController::class, 'clinicIndex']);
    Route::get('/clinic/orders/{order}', [OrderController::class, 'clinicShow']);
    Route::patch('/clinic/orders/{order}/status', [OrderController::class, 'updateStatus']);
});

// Admin-only routes
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('/admin/users', [AdminController::class, 'users']);
    Route::get('/admin/users/{user}', [AdminController::class, 'showUser']);
    Route::put('/admin/users/{user}', [AdminController::class, 'updateUser']);
    Route::delete('/admin/users/{user}', [AdminController::class, 'destroyUser']);

    Route::get('/admin/centers', [AdminController::class, 'centers']);
    Route::post('/admin/centers', [AdminController::class, 'storeCenter']);
    Route::put('/admin/centers/{center}', [AdminController::class, 'updateCenter']);
    Route::delete('/admin/centers/{center}', [AdminController::class, 'destroyCenter']);
});
