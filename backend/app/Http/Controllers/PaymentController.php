<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use App\Services\Payments\PaymentGatewayInterface;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function __construct(private PaymentGatewayInterface $gateway)
    {
    }

    public function initiate(Request $request)
    {
        $validated = $request->validate([
            'payment_method' => ['required', 'in:mobile,card'],
            'amount' => ['required', 'numeric', 'min:0.01'],
            'payment_phone' => ['required_if:payment_method,mobile', 'nullable', 'string', 'max:32'],
            'payment_provider' => ['nullable', 'in:mtn,orange'],
            'card_details' => ['nullable', 'array'],
            'metadata' => ['nullable', 'array'],
        ]);

        $result = $this->gateway->initiate($validated);

        $payment = Payment::create([
            'transaction_reference' => $result['transaction_reference'],
            'user_id' => $request->user()->id,
            'payment_method' => $validated['payment_method'],
            'payment_provider' => $validated['payment_provider'] ?? null,
            'payment_phone' => $result['payment_phone'] ?? ($validated['payment_phone'] ?? null),
            'amount' => $validated['amount'],
            'status' => 'pending',
            'card_last4' => $result['card_last4'] ?? null,
            'metadata' => $validated['metadata'] ?? null,
            'resolves_at' => $result['resolves_at'] ?? null,
            'simulated_outcome' => $result['simulated_outcome'] ?? null,
        ]);

        return response()->json([
            'status' => 'success',
            'data' => [
                'transaction_reference' => $payment->transaction_reference,
                'status' => $payment->status,
                'payment_request' => $result['payment_request'] ?? null,
                'payment_phone' => $payment->payment_phone,
                'expires_at' => $result['expires_at'] ?? null,
            ],
        ], 201);
    }

    public function status(Request $request)
    {
        $validated = $request->validate([
            'transaction_reference' => ['required', 'string'],
        ]);

        $payment = Payment::where('transaction_reference', $validated['transaction_reference'])
            ->where('user_id', $request->user()->id)
            ->first();

        if (! $payment) {
            return response()->json(['message' => 'Transaction not found'], 404);
        }

        $result = $this->gateway->checkStatus($payment);

        if ($result['status'] !== $payment->status) {
            $payment->status = $result['status'];
            $payment->payment_date = $result['payment_date'] ?? $payment->payment_date;
            $payment->card_last4 = $result['card_last4'] ?? $payment->card_last4;
            $payment->save();
        }

        return response()->json([
            'status' => 'success',
            'data' => [
                'transaction_reference' => $payment->transaction_reference,
                'status' => $payment->status,
                'payment_status' => $this->paymentStatusFor($payment->status),
                'payment_date' => $payment->payment_date,
                'payment_phone' => $payment->payment_phone,
                'card_last4' => $payment->card_last4,
                'message' => $result['message'] ?? null,
            ],
        ]);
    }

    private function paymentStatusFor(string $status): ?string
    {
        return match ($status) {
            'successful' => 'paid',
            'pending' => null,
            default => 'failed',
        };
    }
}
