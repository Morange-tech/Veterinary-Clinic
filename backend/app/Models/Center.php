<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Center extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'address',
        'contact',
        'email',
        'user_id',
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
    ];

    protected $casts = [
        'notify_appointments' => 'boolean',
        'notify_orders' => 'boolean',
        'notify_reviews' => 'boolean',
        'notify_low_stock' => 'boolean',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function appointments(): HasMany
    {
        return $this->hasMany(Appointment::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    public function veterinarians(): HasMany
    {
        return $this->hasMany(Veterinarian::class);
    }
}
