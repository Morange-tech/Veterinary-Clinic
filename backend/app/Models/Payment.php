<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Payment extends Model
{
    use HasFactory;

    protected $fillable = [
        'transaction_reference',
        'user_id',
        'order_id',
        'payment_method',
        'payment_provider',
        'payment_phone',
        'amount',
        'status',
        'payment_date',
        'card_last4',
        'metadata',
        'resolves_at',
        'simulated_outcome',
    ];

    protected $casts = [
        'metadata' => 'array',
        'payment_date' => 'datetime',
        'resolves_at' => 'datetime',
        'amount' => 'decimal:2',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function isSuccessful(): bool
    {
        return $this->status === 'successful';
    }

    public function isConsumed(): bool
    {
        return $this->order_id !== null;
    }
}
