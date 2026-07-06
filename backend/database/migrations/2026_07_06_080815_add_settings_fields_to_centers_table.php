<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('centers', function (Blueprint $table) {
            $table->text('description')->nullable()->after('email');
            $table->string('city')->nullable()->after('description');
            $table->string('logo_url')->nullable()->after('city');
            $table->time('opening_time')->nullable()->after('logo_url');
            $table->time('closing_time')->nullable()->after('opening_time');
            $table->unsignedInteger('appointment_duration')->default(30)->after('closing_time');
            $table->boolean('notify_appointments')->default(true)->after('appointment_duration');
            $table->boolean('notify_orders')->default(true)->after('notify_appointments');
            $table->boolean('notify_reviews')->default(true)->after('notify_orders');
            $table->boolean('notify_low_stock')->default(true)->after('notify_reviews');
        });
    }

    public function down(): void
    {
        Schema::table('centers', function (Blueprint $table) {
            $table->dropColumn([
                'description',
                'city',
                'logo_url',
                'opening_time',
                'closing_time',
                'appointment_duration',
                'notify_appointments',
                'notify_orders',
                'notify_reviews',
                'notify_low_stock',
            ]);
        });
    }
};
