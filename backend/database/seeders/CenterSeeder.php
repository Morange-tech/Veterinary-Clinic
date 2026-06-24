<?php

namespace Database\Seeders;

use App\Models\Center;
use App\Models\User;
use Illuminate\Database\Seeder;

class CenterSeeder extends Seeder
{
    public function run(): void
    {
        $clinicStaff = User::where('username', 'clinicstaff')->first();

        Center::create([
            'name' => 'Happy Paws Clinic',
            'address' => '123 Main St',
            'contact' => '+1-555-0101',
            'email' => 'info@happypaws.com',
            'user_id' => $clinicStaff?->id,
        ]);

        Center::create([
            'name' => 'Healthy Tails Veterinary Center',
            'address' => '456 Oak Ave',
            'contact' => '+1-555-0202',
            'email' => 'info@healthytails.com',
        ]);
    }
}
