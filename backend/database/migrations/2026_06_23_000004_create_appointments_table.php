<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('appointments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('center_id')->constrained()->cascadeOnDelete();
            $table->date('appointment_date');
            $table->enum('preferred_period', ['morning', 'afternoon']);
            $table->string('pet_type');
            $table->string('breed');
            $table->integer('age');
            $table->decimal('weight', 5, 2);
            $table->json('services');
            $table->text('notes')->nullable();
            $table->enum('status', ['Pending', 'Approved', 'Cancelled', 'Completed'])->default('Pending');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('appointments');
    }
};
