<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'cart_item_ids' => ['nullable', 'array'],
        ]);

        $cartItems = $request->user()->cartItems()->with('product');

        if (! empty($validated['cart_item_ids'])) {
            $cartItems->whereIn('id', $validated['cart_item_ids']);
        }

        $cartItems = $cartItems->get();

        if ($cartItems->isEmpty()) {
            return response()->json(['message' => 'Cart is empty.'], 422);
        }

        $order = DB::transaction(function () use ($request, $cartItems) {
            $total = $cartItems->sum(fn ($item) => $item->product->price * $item->quantity);

            $order = $request->user()->orders()->create([
                'status' => 'pending',
                'total' => $total,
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

        return response()->json(['data' => $order->load('items')], 201);
    }

    public function index(Request $request)
    {
        return response()->json(['data' => $request->user()->orders()->with('items')->latest()->get()]);
    }

    public function show(Request $request, Order $order)
    {
        if ($order->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        return response()->json(['data' => $order->load('items')]);
    }
}
