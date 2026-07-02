<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AppointmentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'userId' => $this->user_id,
            'centerId' => $this->center_id,
            'pet_id' => $this->pet_id !== null ? (int) $this->pet_id : null,
            'appointmentDate' => $this->appointment_date->format('Y-m-d'),
            'PrefferedPeriod' => $this->preferred_period,
            'petType' => $this->pet_type,
            'breed' => $this->breed,
            'age' => $this->age,
            'weight' => $this->weight,
            'services' => $this->services,
            'notes' => $this->notes,
            'status' => $this->status,
            'createdAt' => $this->created_at,
        ];
    }
}
