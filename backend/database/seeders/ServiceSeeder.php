<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            ['name' => 'Vaccination', 'description' => 'Routine vaccinations to protect your pet.', 'price' => 35.00, 'duration' => 30],
            ['name' => 'Consultation', 'description' => 'General health consultation with a vet.', 'price' => 50.00, 'duration' => 45],
            ['name' => 'Grooming', 'description' => 'Bathing, brushing, and styling for your pet.', 'price' => 60.00, 'duration' => 60],
            ['name' => 'Surgery', 'description' => 'Surgical procedures performed by experienced vets.', 'price' => 200.00, 'duration' => 120],
            ['name' => 'Deworming', 'description' => 'Treatment to eliminate intestinal parasites.', 'price' => 25.00, 'duration' => 20],
            ['name' => 'Dental Care', 'description' => 'Dental cleaning and oral health checks.', 'price' => 80.00, 'duration' => 60],
        ];

        foreach ($services as $service) {
            Service::create($service);
        }
    }
}
