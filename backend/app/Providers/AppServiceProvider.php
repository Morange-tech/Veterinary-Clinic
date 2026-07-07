<?php

namespace App\Providers;

use App\Services\Payments\PaymentGatewayInterface;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Schema;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(PaymentGatewayInterface::class, function ($app) {
            $gatewayKey = config('payments.gateway', 'simulated');
            $gatewayClass = config("payments.gateways.{$gatewayKey}");

            return $app->make($gatewayClass ?? \App\Services\Payments\SimulatedPaymentGateway::class);
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
       Schema::defaultStringLength(191); //
    }
}
