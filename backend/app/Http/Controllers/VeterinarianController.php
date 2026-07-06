<?php

namespace App\Http\Controllers;

use App\Models\Veterinarian;
use Illuminate\Http\Request;

class VeterinarianController extends Controller
{
    public function index(Request $request)
    {
        $center = $request->user()->center()->firstOrFail();

        return response()->json(['data' => $center->veterinarians()->latest()->get()]);
    }

    public function store(Request $request)
    {
        $center = $request->user()->center()->firstOrFail();

        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'last_name' => ['required', 'string', 'max:255'],
            'specialty' => ['nullable', 'string', 'max:255'],
            'years_experience' => ['nullable', 'integer', 'min:0'],
            'phone' => ['nullable', 'string', 'max:255'],
            'image_url' => ['nullable', 'string', 'max:2048'],
            'bio' => ['nullable', 'string'],
            'is_available' => ['nullable', 'boolean'],
        ]);

        $veterinarian = $center->veterinarians()->create($validated);

        return response()->json(['data' => $veterinarian], 201);
    }

    public function update(Request $request, Veterinarian $veterinarian)
    {
        $this->authorizeVeterinarian($request, $veterinarian);

        $validated = $request->validate([
            'first_name' => ['sometimes', 'string', 'max:255'],
            'last_name' => ['sometimes', 'string', 'max:255'],
            'specialty' => ['nullable', 'string', 'max:255'],
            'years_experience' => ['nullable', 'integer', 'min:0'],
            'phone' => ['nullable', 'string', 'max:255'],
            'image_url' => ['nullable', 'string', 'max:2048'],
            'bio' => ['nullable', 'string'],
            'is_available' => ['nullable', 'boolean'],
        ]);

        $veterinarian->update($validated);

        return response()->json(['data' => $veterinarian]);
    }

    public function destroy(Request $request, Veterinarian $veterinarian)
    {
        $this->authorizeVeterinarian($request, $veterinarian);

        $veterinarian->delete();

        return response()->json(['data' => ['message' => 'Veterinarian removed.']]);
    }

    private function authorizeVeterinarian(Request $request, Veterinarian $veterinarian): void
    {
        $centerIds = $request->user()->center->pluck('id');

        abort_unless($centerIds->contains($veterinarian->center_id), 403, 'Forbidden');
    }
}
