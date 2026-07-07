<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->string('transaction_reference')->unique();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('order_id')->nullable()->constrained()->nullOnDelete();
            $table->enum('payment_method', ['mobile', 'card']);
            $table->string('payment_provider')->nullable();
            $table->string('payment_phone')->nullable();
            $table->decimal('amount', 10, 2);
            $table->enum('status', ['pending', 'successful', 'failed', 'cancelled'])->default('pending');
            $table->timestamp('payment_date')->nullable();
            $table->string('card_last4', 4)->nullable();
            $table->json('metadata')->nullable();
            $table->timestamp('resolves_at')->nullable();
            $table->enum('simulated_outcome', ['successful', 'failed'])->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
