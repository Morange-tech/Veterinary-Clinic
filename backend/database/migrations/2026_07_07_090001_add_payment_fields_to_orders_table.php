<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->string('order_code')->nullable()->unique()->after('id');
            $table->string('payment_method')->nullable()->after('delivery_fee');
            $table->string('payment_provider')->nullable()->after('payment_method');
            $table->string('payment_phone')->nullable()->after('payment_provider');
            $table->string('transaction_reference')->nullable()->unique()->after('payment_phone');
            $table->string('payment_status')->default('pending')->after('transaction_reference');
            $table->timestamp('payment_date')->nullable()->after('payment_status');
            $table->json('payment_meta')->nullable()->after('payment_date');
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn([
                'order_code',
                'payment_method',
                'payment_provider',
                'payment_phone',
                'transaction_reference',
                'payment_status',
                'payment_date',
                'payment_meta',
            ]);
        });
    }
};
