<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Appointment extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'center_id',
        'pet_id',
        'appointment_date',
        'preferred_period',
        'pet_type',
        'breed',
        'age',
        'weight',
        'services',
        'notes',
        'status',
    ];

    protected $casts = [
        'services' => 'array',
        'appointment_date' => 'date',
        'pet_id' => 'integer',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function center(): BelongsTo
    {
        return $this->belongsTo(Center::class);
    }

    public function pet(): BelongsTo
    {
        return $this->belongsTo(Pet::class);
    }
}
