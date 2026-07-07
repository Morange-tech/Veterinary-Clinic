<?php

namespace App\Services\Payments;

use App\Models\Payment;

/**
 * Stand-in gateway used until real MTN/Orange Money and card processor
 * integrations are wired up. Mirrors the previous frontend-only mock so
 * behavior stays consistent while the real integration is built out —
 * swap the `payments.gateway` config value once a real gateway class exists.
 */
class SimulatedPaymentGateway implements PaymentGatewayInterface
{
    public function initiate(array $data): array
    {
        $phone = $this->normalizePhone($data['payment_phone'] ?? null);
        $minDelay = (int) config('payments.simulated.min_delay_seconds', 3);
        $maxDelay = (int) config('payments.simulated.max_delay_seconds', 6);
        $successRate = (float) config('payments.simulated.success_rate', 0.88);

        $resolvesAt = now()->addSeconds(random_int($minDelay, $maxDelay));
        $outcome = (mt_rand() / mt_getrandmax()) <= $successRate ? 'successful' : 'failed';

        return [
            'transaction_reference' => $this->generateReference(),
            'status' => 'pending',
            'payment_request' => ($data['payment_method'] ?? null) === 'mobile'
                ? 'Payment request sent to '.($phone ?: 'your phone number')
                : 'Card authorization started',
            'payment_phone' => $phone,
            'card_last4' => $this->extractCardLast4($data),
            'expires_at' => now()->addMinutes((int) config('payments.expiry_minutes', 15)),
            'resolves_at' => $resolvesAt,
            'simulated_outcome' => $outcome,
        ];
    }

    public function checkStatus(Payment $payment): array
    {
        if ($payment->status !== 'pending') {
            return [
                'status' => $payment->status,
                'payment_date' => $payment->payment_date,
                'card_last4' => $payment->card_last4,
                'message' => $this->messageFor($payment->status),
            ];
        }

        if ($payment->resolves_at && now()->greaterThanOrEqualTo($payment->resolves_at)) {
            $status = $payment->simulated_outcome ?? 'failed';

            return [
                'status' => $status,
                'payment_date' => now(),
                'card_last4' => $payment->card_last4,
                'message' => $this->messageFor($status),
            ];
        }

        return [
            'status' => 'pending',
            'payment_date' => null,
            'card_last4' => $payment->card_last4,
            'message' => 'Waiting for confirmation',
        ];
    }

    private function messageFor(string $status): string
    {
        return match ($status) {
            'successful' => 'Payment successful',
            'failed' => 'Payment failed',
            'cancelled' => 'Payment cancelled',
            default => 'Waiting for confirmation',
        };
    }

    private function generateReference(): string
    {
        return sprintf('TX-%d-%d', (int) (microtime(true) * 1000), random_int(0, 99999));
    }

    private function normalizePhone(?string $phone): ?string
    {
        if (! $phone) {
            return null;
        }

        $normalized = preg_replace('/[^+\d]/', '', $phone);

        return $normalized ?: null;
    }

    private function extractCardLast4(array $data): ?string
    {
        if (($data['payment_method'] ?? null) !== 'card') {
            return null;
        }

        $cardNumber = $data['card_details']['card_number'] ?? $data['card_details']['cardNumber'] ?? null;

        if (! $cardNumber) {
            return null;
        }

        $digits = preg_replace('/\D/', '', (string) $cardNumber);

        return $digits ? substr($digits, -4) : null;
    }
}
