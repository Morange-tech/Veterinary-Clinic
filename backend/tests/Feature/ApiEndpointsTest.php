<?php

namespace Tests\Feature;

use App\Models\Center;
use App\Models\Notification;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiEndpointsTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_clinics_endpoints_are_available(): void
    {
        $center = Center::create([
            'name' => 'Happy Paws Clinic',
            'address' => '123 Main St',
            'contact' => '+237600000000',
            'email' => 'info@happypaws.com',
        ]);

        $listResponse = $this->getJson('/api/clinics');
        $listResponse->assertOk()
            ->assertJsonPath('data.0.name', 'Happy Paws Clinic');

        $detailResponse = $this->getJson('/api/clinics/'.$center->id);
        $detailResponse->assertOk()
            ->assertJsonPath('data.id', $center->id)
            ->assertJsonPath('data.name', 'Happy Paws Clinic')
            ->assertJsonStructure([
                'data' => [
                    'id',
                    'name',
                    'address',
                    'contact',
                    'email',
                    'phone',
                    'veterinarians',
                ],
            ]);
    }

    public function test_recent_notifications_endpoint_returns_latest_items_for_authenticated_user(): void
    {
        $user = User::create([
            'full_name' => 'Test User',
            'username' => 'testuser',
            'email' => 'test@example.com',
            'password' => 'secret12345',
            'role' => 'client',
        ]);

        Notification::create([
            'user_id' => $user->id,
            'title' => 'Appointment Confirmed',
            'message' => 'Your appointment is confirmed.',
            'is_read' => false,
        ]);

        $response = $this->actingAs($user, 'sanctum')->getJson('/api/notifications/recent');

        $response->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'Appointment Confirmed');
    }

    public function test_clinic_settings_endpoints_support_read_and_update(): void
    {
        $user = User::create([
            'full_name' => 'Clinic Manager',
            'username' => 'clinicmanager',
            'email' => 'manager@example.com',
            'password' => 'secret12345',
            'role' => 'clinic',
        ]);

        $center = Center::create([
            'name' => 'VetCare Clinic',
            'address' => 'Akwa, Douala',
            'contact' => '+237670000000',
            'email' => 'clinic@example.com',
            'user_id' => $user->id,
        ]);

        $readResponse = $this->actingAs($user, 'sanctum')->getJson('/api/clinic/settings');
        $readResponse->assertOk()
            ->assertJsonPath('data.name', 'VetCare Clinic');

        $updateResponse = $this->actingAs($user, 'sanctum')->putJson('/api/clinic/settings', [
            'name' => 'Updated Clinic',
            'phone' => '+237680000000',
            'city' => 'Douala',
        ]);

        $updateResponse->assertOk()
            ->assertJsonPath('data.name', 'Updated Clinic')
            ->assertJsonPath('data.phone', '+237680000000');

        $center->refresh();
        $this->assertSame('Updated Clinic', $center->name);
    }
}
