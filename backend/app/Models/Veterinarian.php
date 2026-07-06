<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Veterinarian extends Model
{
    use HasFactory;

    protected $fillable = [
        'center_id',
        'first_name',
        'last_name',
        'specialty',
        'years_experience',
        'phone',
        'rating',
        'is_available',
        'image_url',
        'bio',
    ];

    protected $casts = [
        'is_available' => 'boolean',
        'rating' => 'float',
        'years_experience' => 'integer',
    ];

    public function center(): BelongsTo
    {
        return $this->belongsTo(Center::class);
    }
}
