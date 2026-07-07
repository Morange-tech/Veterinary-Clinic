<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Payment;
use App\Models\Product;
use App\Services\Payments\PaymentGatewayInterface;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    private const DELIVERY_FEE = 2500;

    public function __construct(private PaymentGatewayInterface $gateway)
    {
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:255'],
            'address' => ['required', 'string', 'max:255'],
            'notes' => ['nullable', 'string'],
            'payment_method' => ['required', 'in:mobile,card'],
            'payment_phone' => ['nullable', 'string', 'max:32'],
            'payment_provider' => ['nullable', 'in:mtn,orange'],
            'transaction_reference' => ['required', 'string'],
            'payment_meta' => ['nullable', 'array'],
        ]);

        $payment = Payment::where('transaction_reference', $validated['transaction_reference'])
            ->where('user_id', $request->user()->id)
            ->first();

        if (! $payment) {
            return response()->json(['message' => 'Invalid transaction reference.'], 422);
        }

        if ($payment->isConsumed()) {
            return response()->json(['message' => 'This transaction has already been used for another order.'], 422);
        }

        if ($payment->status === 'pending') {
            $result = $this->gateway->checkStatus($payment);
            $payment->status = $result['status'];
            $payment->payment_date = $result['payment_date'] ?? $payment->payment_date;
            $payment->save();
        }

        if ($payment->status !== 'successful') {
            $message = $payment->status === 'pending'
                ? 'Payment has not been confirmed yet.'
                : 'Payment was not successful.';

            return response()->json(['message' => $message], 422);
        }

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

        $expectedTotal = $cartItems->sum(fn ($item) => $item->product->price * $item->quantity) + self::DELIVERY_FEE;

        if (abs($expectedTotal - (float) $payment->amount) > 0.01) {
            return response()->json(['message' => 'Payment amount does not match the order total.'], 422);
        }

        try {
            $order = DB::transaction(function () use ($request, $validated, $cartItems, $payment) {
                $productIds = $cartItems->pluck('product_id');
                $lockedProducts = Product::whereIn('id', $productIds)->lockForUpdate()->get()->keyBy('id');

                foreach ($cartItems as $item) {
                    $product = $lockedProducts->get($item->product_id);
                    if (! $product || $product->stock < $item->quantity) {
                        throw new \RuntimeException('Maximum available stock reached for '.($product->name ?? 'this product').'.');
                    }
                }

                $subtotal = $cartItems->sum(fn ($item) => $lockedProducts[$item->product_id]->price * $item->quantity);
                $deliveryFee = self::DELIVERY_FEE;

                do {
                    $orderCode = 'ORD-'.strtoupper(Str::random(8));
                } while (Order::where('order_code', $orderCode)->exists());

                $order = $request->user()->orders()->create([
                    'order_code' => $orderCode,
                    'name' => $validated['name'],
                    'phone' => $validated['phone'],
                    'address' => $validated['address'],
                    'notes' => $validated['notes'] ?? null,
                    'status' => 'pending',
                    'subtotal' => $subtotal,
                    'delivery_fee' => $deliveryFee,
                    'total' => $subtotal + $deliveryFee,
                    'payment_method' => $validated['payment_method'],
                    'payment_provider' => $validated['payment_provider'] ?? $payment->payment_provider,
                    'payment_phone' => $validated['payment_phone'] ?? $payment->payment_phone,
                    'transaction_reference' => $payment->transaction_reference,
                    'payment_status' => 'paid',
                    'payment_date' => $payment->payment_date ?? now(),
                    'payment_meta' => array_filter([
                        'card_last4' => $payment->card_last4,
                        'payment_request' => $validated['payment_meta']['payment_request'] ?? null,
                    ]),
                ]);

                foreach ($cartItems as $item) {
                    $product = $lockedProducts[$item->product_id];

                    $order->items()->create([
                        'product_id' => $item->product_id,
                        'quantity' => $item->quantity,
                        'unit_price' => $product->price,
                    ]);

                    $product->decrement('stock', $item->quantity);
                    $item->delete();
                }

                $payment->update(['order_id' => $order->id]);

                return $order;
            });
        } catch (\RuntimeException $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }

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
            'order_code' => $order->order_code,
            'status' => $order->status,
            'subtotal' => $order->subtotal,
            'delivery_fee' => $order->delivery_fee,
            'total' => $order->total,
            'phone' => $order->phone,
            'address' => $order->address,
            'notes' => $order->notes,
            'payment_method' => $order->payment_method,
            'payment_provider' => $order->payment_provider,
            'payment_phone' => $order->payment_phone,
            'transaction_reference' => $order->transaction_reference,
            'payment_status' => $order->payment_status,
            'payment_date' => $order->payment_date,
            'payment_meta' => $order->payment_meta,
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
