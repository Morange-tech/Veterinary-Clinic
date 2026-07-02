<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->string('name')->nullable()->after('user_id');
            $table->string('phone')->nullable()->after('name');
            $table->string('address')->nullable()->after('phone');
            $table->text('notes')->nullable()->after('address');
            $table->decimal('subtotal', 10, 2)->default(0)->after('notes');
            $table->decimal('delivery_fee', 10, 2)->default(0)->after('subtotal');
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn(['name', 'phone', 'address', 'notes', 'subtotal', 'delivery_fee']);
        });
    }
};
