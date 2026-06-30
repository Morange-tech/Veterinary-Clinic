<?php

namespace App\Http\Controllers;

use App\Models\Center;
use Illuminate\Http\Request;

class CenterController extends Controller
{
    public function index()
    {
        $centers = Center::all(['id', 'name', 'address', 'contact', 'email']);

        return response()->json(['data' => $centers]);
    }

    public function publicIndex()
    {
        $centers = Center::query()->latest()->get();

        return response()->json([
            'data' => $centers->map(fn (Center $center) => $this->transformCenter($center)),
        ]);
    }

    public function publicShow(Center $center)
    {
        return response()->json([
            'data' => $this->transformCenter($center),
        ]);
    }

    public function clinicSettings(Request $request)
    {
        $center = $request->user()->center()->first();

        abort_unless($center, 404, 'Clinic settings not found.');

        return response()->json(['data' => $this->transformClinicSettings($center)]);
    }

    public function updateClinicSettings(Request $request)
    {
        $center = $request->user()->center()->first();

        abort_unless($center, 404, 'Clinic settings not found.');

        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:255'],
            'address' => ['sometimes', 'string', 'max:255'],
            'contact' => ['sometimes', 'string', 'max:255'],
            'email' => ['sometimes', 'string', 'email', 'max:255'],
            'phone' => ['sometimes', 'string', 'max:255'],
            'city' => ['sometimes', 'string', 'max:255'],
        ]);

        if (array_key_exists('phone', $validated) && ! array_key_exists('contact', $validated)) {
            $validated['contact'] = $validated['phone'];
        }

        $center->fill($validated);
        $center->save();

        return response()->json(['data' => $this->transformClinicSettings($center)]);
    }

    private function transformCenter(Center $center): array
    {
        return [
            'id' => $center->id,
            'name' => $center->name,
            'address' => $center->address,
            'contact' => $center->contact,
            'email' => $center->email,
            'phone' => $center->contact,
            'veterinarians' => [],
        ];
    }

    private function transformClinicSettings(Center $center): array
    {
        return [
            'id' => $center->id,
            'name' => $center->name,
            'address' => $center->address,
            'contact' => $center->contact,
            'email' => $center->email,
            'phone' => $center->contact,
            'city' => null,
        ];
    }
}
