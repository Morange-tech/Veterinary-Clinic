<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'full_name' => 'Admin User',
            'username' => 'admin',
            'email' => 'admin@vetclinic.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        User::create([
            'full_name' => 'Clinic Staff',
            'username' => 'clinicstaff',
            'email' => 'clinic@vetclinic.com',
            'password' => Hash::make('password'),
            'role' => 'clinic',
        ]);

        User::create([
            'full_name' => 'Jane Doe',
            'username' => 'janedoe',
            'email' => 'jane@example.com',
            'password' => Hash::make('password'),
            'role' => 'client',
        ]);
    }
}
