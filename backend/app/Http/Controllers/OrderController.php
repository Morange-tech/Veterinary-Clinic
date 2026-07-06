<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    private const DELIVERY_FEE = 2500;

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:255'],
            'address' => ['required', 'string', 'max:255'],
            'notes' => ['nullable', 'string'],
        ]);

        $cartItems = $request->user()->cartItems()->with('product')->get();

        if ($cartItems->isEmpty()) {
            return response()->json(['message' => 'Cart is empty.'], 422);
        }

        foreach ($cartItems as $item) {
            if (! $item->product || $item->product->stock < $item->quantity) {
                $name = $item->product->name ?? 'this product';

                return response()->json(['message' => "Maximum available stock reached for {$name}."], 422);
            }
        }

        $order = DB::transaction(function () use ($request, $validated, $cartItems) {
            $subtotal = $cartItems->sum(fn ($item) => $item->product->price * $item->quantity);
            $deliveryFee = self::DELIVERY_FEE;

            $order = $request->user()->orders()->create([
                'name' => $validated['name'],
                'phone' => $validated['phone'],
                'address' => $validated['address'],
                'notes' => $validated['notes'] ?? null,
                'status' => 'pending',
                'subtotal' => $subtotal,
                'delivery_fee' => $deliveryFee,
                'total' => $subtotal + $deliveryFee,
            ]);

            foreach ($cartItems as $item) {
                $order->items()->create([
                    'product_id' => $item->product_id,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->product->price,
                ]);

                $item->product->decrement('stock', $item->quantity);
                $item->delete();
            }

            return $order;
        });

        return response()->json(['status' => 'success', 'data' => $this->formatOrder($order->load('items.product'))], 201);
    }

    public function index(Request $request)
    {
        $orders = $request->user()->orders()->latest()->get();

        return response()->json(['status' => 'success', 'data' => $orders]);
    }

    public function show(Request $request, Order $order)
    {
        if ($order->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        return response()->json(['status' => 'success', 'data' => $this->formatOrder($order->load('items.product'))]);
    }

    public function clinicIndex(Request $request)
    {
        $query = Order::with(['items.product', 'user'])->latest();

        if ($request->filled('status')) {
            $query->where('status', strtolower($request->query('status')));
        }

        $orders = $query->get()->map(fn ($order) => array_merge(
            $this->formatOrder($order),
            ['customer_name' => $order->user?->full_name ?? $order->name ?? null]
        ));

        return response()->json(['data' => $orders]);
    }

    public function clinicShow(Order $order)
    {
        return response()->json(['data' => array_merge(
            $this->formatOrder($order->load('items.product')),
            ['customer_name' => $order->user?->full_name ?? $order->name ?? null]
        )]);
    }

    public function updateStatus(Request $request, Order $order)
    {
        $validated = $request->validate([
            'status' => ['required', 'in:pending,processing,completed,cancelled'],
        ]);

        $order->update(['status' => $validated['status']]);

        return response()->json(['data' => $this->formatOrder($order->load('items.product'))]);
    }

    private function formatOrder(Order $order): array
    {
        return [
            'id' => $order->id,
            'status' => $order->status,
            'subtotal' => $order->subtotal,
            'delivery_fee' => $order->delivery_fee,
            'total' => $order->total,
            'phone' => $order->phone,
            'address' => $order->address,
            'notes' => $order->notes,
            'created_at' => $order->created_at,
            'items' => $order->items->map(function ($item) {
                return [
                    'id' => $item->id,
                    'product_id' => $item->product_id,
                    'name' => $item->product->name ?? null,
                    'image' => $item->product->image ?? null,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                    'line_total' => round($item->quantity * $item->unit_price, 2),
                ];
            }),
        ];
    }
}
