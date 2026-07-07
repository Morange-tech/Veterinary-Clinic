<?php

namespace App\Services\Payments;

use App\Models\Payment;

interface PaymentGatewayInterface
{
    /**
     * Start a payment with the provider. Must return an array with keys:
     * transaction_reference, status, payment_request, payment_phone, card_last4,
     * expires_at, resolves_at, simulated_outcome.
     */
    public function initiate(array $data): array;

    /**
     * Check the current status of a payment with the provider. Must return an array
     * with keys: status, payment_date, card_last4, message.
     */
    public function checkStatus(Payment $payment): array;
}
