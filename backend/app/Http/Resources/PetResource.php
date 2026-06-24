<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PetResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'userId' => $this->user_id,
            'name' => $this->name,
            'type' => $this->type,
            'breed' => $this->breed,
            'age' => $this->age,
            'weight' => $this->weight,
            'gender' => $this->gender,
            'color' => $this->color,
            'notes' => $this->notes,
            'image' => $this->image,
            'createdAt' => $this->created_at,
            'updatedAt' => $this->updated_at,
        ];
    }
}
