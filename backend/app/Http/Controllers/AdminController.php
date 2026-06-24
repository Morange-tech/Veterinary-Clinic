<?php

namespace App\Http\Controllers;

use App\Http\Resources\UserResource;
use App\Models\Center;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AdminController extends Controller
{
    public function users(Request $request)
    {
        $query = User::query();

        if ($request->filled('role')) {
            $query->where('role', $request->query('role'));
        }

        return response()->json(['data' => UserResource::collection($query->get())]);
    }

    public function showUser(User $user)
    {
        return response()->json(['data' => new UserResource($user)]);
    }

    public function updateUser(Request $request, User $user)
    {
        $validated = $request->validate([
            'fullName' => ['sometimes', 'string', 'max:255'],
            'username' => ['sometimes', 'string', 'max:255', Rule::unique('users', 'username')->ignore($user->id)],
            'email' => ['sometimes', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'role' => ['sometimes', 'in:client,admin,clinic'],
        ]);

        $user->update([
            'full_name' => $validated['fullName'] ?? $user->full_name,
            'username' => $validated['username'] ?? $user->username,
            'email' => $validated['email'] ?? $user->email,
            'role' => $validated['role'] ?? $user->role,
        ]);

        return response()->json(['data' => new UserResource($user)]);
    }

    public function destroyUser(User $user)
    {
        $user->delete();

        return response()->json(['data' => ['message' => 'User deleted.']]);
    }

    public function centers()
    {
        return response()->json(['data' => Center::all()]);
    }

    public function storeCenter(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'address' => ['required', 'string', 'max:255'],
            'contact' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255'],
            'userId' => ['nullable', 'exists:users,id'],
        ]);

        $center = Center::create([
            'name' => $validated['name'],
            'address' => $validated['address'],
            'contact' => $validated['contact'],
            'email' => $validated['email'],
            'user_id' => $validated['userId'] ?? null,
        ]);

        return response()->json(['data' => $center], 201);
    }

    public function updateCenter(Request $request, Center $center)
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:255'],
            'address' => ['sometimes', 'string', 'max:255'],
            'contact' => ['sometimes', 'string', 'max:255'],
            'email' => ['sometimes', 'string', 'email', 'max:255'],
            'userId' => ['nullable', 'exists:users,id'],
        ]);

        $center->update([
            'name' => $validated['name'] ?? $center->name,
            'address' => $validated['address'] ?? $center->address,
            'contact' => $validated['contact'] ?? $center->contact,
            'email' => $validated['email'] ?? $center->email,
            'user_id' => array_key_exists('userId', $validated) ? $validated['userId'] : $center->user_id,
        ]);

        return response()->json(['data' => $center]);
    }

    public function destroyCenter(Center $center)
    {
        $center->delete();

        return response()->json(['data' => ['message' => 'Center deleted.']]);
    }
}
