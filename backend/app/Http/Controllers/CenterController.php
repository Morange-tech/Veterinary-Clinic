<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\Center;
use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use Carbon\Carbon;
use Illuminate\Http\Request;

class CenterController extends Controller
{
    public function index()
    {
        $centers = Center::all(['id', 'name', 'address', 'contact', 'email']);

        return response()->json(['data' => $centers]);
    }

    public function publicIndex()
    {
        $centers = Center::query()->latest()->get();

        return response()->json([
            'data' => $centers->map(fn (Center $center) => $this->transformCenter($center)),
        ]);
    }

    public function publicShow(Center $center)
    {
        return response()->json([
            'data' => $this->transformCenter($center),
        ]);
    }

    public function clinicSettings(Request $request)
    {
        $center = $request->user()->center()->first();

        abort_unless($center, 404, 'Clinic settings not found.');

        return response()->json(['data' => $this->transformClinicSettings($center)]);
    }

    public function updateClinicSettings(Request $request)
    {
        $center = $request->user()->center()->first();

        abort_unless($center, 404, 'Clinic settings not found.');

        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:255'],
            'address' => ['sometimes', 'string', 'max:255'],
            'contact' => ['sometimes', 'string', 'max:255'],
            'email' => ['sometimes', 'string', 'email', 'max:255'],
            'phone' => ['sometimes', 'string', 'max:255'],
            'city' => ['sometimes', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'logo_url' => ['nullable', 'string', 'max:2048'],
            'opening_time' => ['sometimes', 'string'],
            'closing_time' => ['sometimes', 'string'],
            'appointment_duration' => ['sometimes', 'integer', 'min:5'],
            'notify_appointments' => ['sometimes', 'boolean'],
            'notify_orders' => ['sometimes', 'boolean'],
            'notify_reviews' => ['sometimes', 'boolean'],
            'notify_low_stock' => ['sometimes', 'boolean'],
        ]);

        if (array_key_exists('phone', $validated) && ! array_key_exists('contact', $validated)) {
            $validated['contact'] = $validated['phone'];
        }

        $center->fill($validated);
        $center->save();

        return response()->json(['data' => $this->transformClinicSettings($center)]);
    }

    public function clinicDashboard(Request $request)
    {
        $centerIds = $request->user()->center()->pluck('id');

        $today = Carbon::today()->format('Y-m-d');

        $todayAppointments = Appointment::whereIn('center_id', $centerIds)
            ->where('appointment_date', $today)
            ->count();

        $pendingAppointments = Appointment::whereIn('center_id', $centerIds)
            ->where('status', 'Pending')
            ->count();

        $totalProducts = Product::count();

        $monthlyRevenue = Order::whereMonth('created_at', Carbon::now()->month)
            ->whereYear('created_at', Carbon::now()->year)
            ->where('status', '!=', 'cancelled')
            ->sum('total');

        $recentAppointments = Appointment::whereIn('center_id', $centerIds)
            ->with('user')
            ->latest()
            ->take(5)
            ->get()
            ->map(fn ($a) => [
                'id' => $a->id,
                'pet_name' => $a->pet_type,
                'owner_name' => $a->user->full_name ?? 'Unknown',
                'status' => $a->status,
            ]);

        $recentOrders = Order::latest()->take(5)->get()->map(fn ($o) => [
            'id' => $o->id,
            'order_code' => 'ORD-' . str_pad($o->id, 4, '0', STR_PAD_LEFT),
            'total' => $o->total,
            'created_at' => $o->created_at,
        ]);

        $lowStockProducts = Product::where('stock', '<=', 5)
            ->take(5)
            ->get()
            ->map(fn ($p) => [
                'id' => $p->id,
                'name' => $p->name,
                'stock' => $p->stock,
            ]);

        $recentReviews = Review::whereIn('center_id', $centerIds)
            ->with('user')
            ->latest()
            ->take(5)
            ->get()
            ->map(fn ($r) => [
                'id' => $r->id,
                'rating' => $r->rating,
                'comment' => $r->comment,
                'customer_name' => $r->user->full_name ?? 'Anonymous',
            ]);

        return response()->json([
            'data' => [
                'today_appointments' => $todayAppointments,
                'pending_appointments' => $pendingAppointments,
                'total_products' => $totalProducts,
                'monthly_revenue' => $monthlyRevenue,
                'recent_appointments' => $recentAppointments,
                'recent_orders' => $recentOrders,
                'low_stock_products' => $lowStockProducts,
                'recent_reviews' => $recentReviews,
            ],
        ]);
    }

    private function transformCenter(Center $center): array
    {
        return [
            'id' => $center->id,
            'name' => $center->name,
            'address' => $center->address,
            'contact' => $center->contact,
            'email' => $center->email,
            'phone' => $center->contact,
            'veterinarians' => [],
        ];
    }

    private function transformClinicSettings(Center $center): array
    {
        return [
            'id' => $center->id,
            'name' => $center->name,
            'address' => $center->address,
            'contact' => $center->contact,
            'email' => $center->email,
            'phone' => $center->contact,
            'city' => $center->city,
            'description' => $center->description,
            'logo_url' => $center->logo_url,
            'opening_time' => $center->opening_time,
            'closing_time' => $center->closing_time,
            'appointment_duration' => $center->appointment_duration,
            'notify_appointments' => $center->notify_appointments,
            'notify_orders' => $center->notify_orders,
            'notify_reviews' => $center->notify_reviews,
            'notify_low_stock' => $center->notify_low_stock,
        ];
    }
}
