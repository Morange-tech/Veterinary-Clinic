<?php

return [
    // Active gateway key, looked up in the `gateways` map below.
    'gateway' => env('PAYMENT_GATEWAY', 'simulated'),

    // Register real gateways here (e.g. 'mtn' => MtnMobileMoneyGateway::class)
    // as they are built, then flip PAYMENT_GATEWAY without touching controllers.
    'gateways' => [
        'simulated' => \App\Services\Payments\SimulatedPaymentGateway::class,
    ],

    'simulated' => [
        'success_rate' => (float) env('PAYMENT_SIMULATED_SUCCESS_RATE', 0.88),
        'min_delay_seconds' => (int) env('PAYMENT_SIMULATED_MIN_DELAY', 3),
        'max_delay_seconds' => (int) env('PAYMENT_SIMULATED_MAX_DELAY', 6),
    ],

    'expiry_minutes' => (int) env('PAYMENT_EXPIRY_MINUTES', 15),
];
