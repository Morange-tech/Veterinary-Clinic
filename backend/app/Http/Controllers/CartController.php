<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use Illuminate\Http\Request;

class CartController extends Controller
{
    public function index(Request $request)
    {
        $items = $request->user()->cartItems()->with('product')->get();

        $orphans = $items->filter(fn (CartItem $item) => ! $item->product);

        if ($orphans->isNotEmpty()) {
            CartItem::whereIn('id', $orphans->pluck('id'))->delete();
            $items = $items->reject(fn (CartItem $item) => ! $item->product)->values();
        }

        $data = $items->map(function (CartItem $item) {
            return [
                'id' => $item->id,
                'productId' => $item->product->id,
                'name' => $item->product->name,
                'image' => $item->product->image,
                'price' => $item->product->price,
                'stock' => $item->product->stock,
                'quantity' => $item->quantity,
            ];
        })->values();

        return response()->json(['status' => 'success', 'data' => $data]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'productId' => ['required', 'exists:products,id'],
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        $item = $request->user()->cartItems()->where('product_id', $validated['productId'])->first();

        if ($item) {
            $item->update(['quantity' => $item->quantity + $validated['quantity']]);
        } else {
            $item = $request->user()->cartItems()->create([
                'product_id' => $validated['productId'],
                'quantity' => $validated['quantity'],
            ]);
        }

        return response()->json(['status' => 'success', 'data' => $item], 201);
    }

    public function update(Request $request, CartItem $cartItem)
    {
        if ($cartItem->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

         $cartItem->update(['quantity' => $cartItem->quantity + $validated['quantity']]);

        return response()->json(['status' => 'success', 'data' => $cartItem]);
    }

    public function destroy(Request $request, CartItem $cartItem)
    {
        if ($cartItem->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $cartItem->delete();

        return response()->json(['status' => 'success', 'data' => ['message' => 'Item removed from cart.']]);
    }

    public function clear(Request $request)
    {
        $request->user()->cartItems()->delete();

        return response()->json(['status' => 'success', 'data' => ['message' => 'Cart cleared.']]);
    }
}
