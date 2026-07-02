<?php

namespace App\Http\Controllers;

use App\Http\Resources\PetResource;
use App\Models\Pet;
use Illuminate\Http\Request;

class PetController extends Controller
{
    public function index(Request $request)
    {
        $pets = $request->user()->pets;

        return response()->json(['data' => PetResource::collection($pets)]);
    }

    public function show(Request $request, Pet $pet)
    {
        if ($pet->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        return response()->json(['data' => new PetResource($pet)]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'type' => ['required', 'in:Dog,Cat,Rabbit,Bird'],
            'breed' => ['required', 'string', 'max:255'],
            'age' => ['required', 'integer', 'min:0'],
            'weight' => ['required', 'numeric'],
            'gender' => ['required', 'in:Male,Female'],
            'color' => ['required', 'string', 'max:255'],
            'notes' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif', 'max:2048'],
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('pets', 'public');
        }

        $pet = $request->user()->pets()->create($validated);

        return response()->json(['data' => new PetResource($pet)], 201);
    }

    public function update(Request $request, Pet $pet)
    {
        if ($pet->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:255'],
            'type' => ['sometimes', 'in:Dog,Cat,Rabbit,Bird'],
            'breed' => ['sometimes', 'string', 'max:255'],
            'age' => ['sometimes', 'integer', 'min:0'],
            'weight' => ['sometimes', 'numeric'],
            'gender' => ['sometimes', 'in:Male,Female'],
            'color' => ['sometimes', 'string', 'max:255'],
            'notes' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif', 'max:2048'],
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('pets', 'public');
        }

        $pet->update($validated);

        return response()->json(['data' => new PetResource($pet)]);
    }

    public function destroy(Request $request, Pet $pet)
    {
        if ($pet->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $pet->delete();

        return response()->json(['data' => ['message' => 'Pet deleted.']]);
    }

    public function categories()
    {
        $categories = [
            ['id' => 1, 'name' => 'Dog', 'description' => 'Canine companions'],
            ['id' => 2, 'name' => 'Cat', 'description' => 'Feline companions'],
            ['id' => 3, 'name' => 'Rabbit', 'description' => 'Small herbivorous pets'],
            ['id' => 4, 'name' => 'Bird', 'description' => 'Avian companions'],
        ];

        return response()->json(['data' => $categories]);
    }
}
