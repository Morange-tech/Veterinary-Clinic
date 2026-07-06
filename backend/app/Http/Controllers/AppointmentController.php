<?php

namespace App\Http\Controllers;

use App\Http\Resources\AppointmentResource;
use App\Models\Appointment;
use App\Models\Center;
use App\Models\Notification;
use Carbon\Carbon;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{
    private const MAX_SLOTS_PER_DAY = 10;

    public function availability(Center $center)
    {
        $dates = collect();

        for ($i = 0; $i < 30; $i++) {
            $date = Carbon::today()->addDays($i)->format('Y-m-d');

            $booked = Appointment::where('center_id', $center->id)
                ->where('appointment_date', $date)
                ->whereIn('status', ['Pending', 'Approved'])
                ->count();

            $dates->push([
                'date' => $date,
                'remaining' => max(self::MAX_SLOTS_PER_DAY - $booked, 0),
            ]);
        }

        return response()->json(['data' => $dates]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'centerId' => ['required', 'exists:centers,id'],
            'pet_id' => ['nullable', 'exists:pets,id'],
            'appointmentDate' => ['required', 'date'],
            'PrefferedPeriod' => ['required', 'in:morning,afternoon'],
            'petType' => ['required', 'string'],
            'breed' => ['required', 'string'],
            'age' => ['required', 'integer', 'min:0'],
            'weight' => ['required', 'numeric'],
            'services' => ['required', 'array'],
            'notes' => ['nullable', 'string'],
        ]);

        $appointment = $request->user()->appointments()->create([
            'center_id' => $validated['centerId'],
            'pet_id' => $validated['pet_id'] ?? null,
            'appointment_date' => $validated['appointmentDate'],
            'preferred_period' => $validated['PrefferedPeriod'],
            'pet_type' => $validated['petType'],
            'breed' => $validated['breed'],
            'age' => $validated['age'],
            'weight' => $validated['weight'],
            'services' => $validated['services'],
            'notes' => $validated['notes'] ?? null,
            'status' => 'Pending',
        ]);

        Notification::create([
            'user_id' => $request->user()->id,
            'title' => 'Appointment Received',
            'message' => "Your appointment for {$appointment->appointment_date->format('Y-m-d')} is pending approval.",
        ]);

        return response()->json(['data' => new AppointmentResource($appointment)], 201);
    }

    public function index(Request $request)
    {
        $query = $request->user()->appointments();

        if ($request->has('status')) {
            $query->where('status', $request->query('status'));
        } else {
            $query->where('status', '!=', 'Pending');
        }

        return response()->json(['data' => AppointmentResource::collection($query->get())]);
    }

    public function upcoming(Request $request)
    {
        $appointment = $request->user()->appointments()
            ->where('status', 'Pending')
            ->where('appointment_date', '>=', Carbon::today())
            ->orderBy('appointment_date')
            ->with('center')
            ->first();

        if (! $appointment) {
            return response()->json(['data' => null]);
        }

        $services = $appointment->services;

        return response()->json([
            'data' => [
                'id' => $appointment->id,
                'date' => $appointment->appointment_date->format('Y-m-d'),
                'time' => $appointment->preferred_period,
                'clinic' => $appointment->center->name,
                'pet' => $appointment->pet_type,
                'service' => $services[0] ?? null,
                'status' => $appointment->status,
            ],
        ]);
    }

    public function clinicIndex(Request $request)
    {
        $centerIds = $request->user()->center->pluck('id');

        $query = Appointment::whereIn('center_id', $centerIds)->with(['user', 'center']);

        if ($request->has('status')) {
            $query->where('status', $request->query('status'));
        }

        $appointments = $query->orderBy('appointment_date')->get()->map(function (Appointment $appointment) {
            return [
                'id' => $appointment->id,
                'clientName' => $appointment->user->full_name,
                'clinic' => $appointment->center->name,
                'appointmentDate' => $appointment->appointment_date->format('Y-m-d'),
                'PrefferedPeriod' => $appointment->preferred_period,
                'petType' => $appointment->pet_type,
                'breed' => $appointment->breed,
                'age' => $appointment->age,
                'weight' => $appointment->weight,
                'services' => $appointment->services,
                'notes' => $appointment->notes,
                'status' => $appointment->status,
                'createdAt' => $appointment->created_at,
            ];
        });

        return response()->json(['data' => $appointments]);
    }

    public function clinicShow(Request $request, Appointment $appointment)
    {
        $this->authorizeClinicAppointment($request, $appointment);

        return response()->json(['data' => new AppointmentResource($appointment->load(['user', 'center']))]);
    }

    public function updateStatus(Request $request, Appointment $appointment)
    {
        $this->authorizeClinicAppointment($request, $appointment);

        $validated = $request->validate([
            'status' => ['required', 'in:Pending,Approved,Cancelled,Completed'],
        ]);

        return response()->json(['data' => $this->applyStatus($appointment, $validated['status'])]);
    }

    public function approve(Request $request, Appointment $appointment)
    {
        $this->authorizeClinicAppointment($request, $appointment);

        return response()->json(['data' => $this->applyStatus($appointment, 'Approved')]);
    }

    public function cancel(Request $request, Appointment $appointment)
    {
        $this->authorizeClinicAppointment($request, $appointment);

        return response()->json(['data' => $this->applyStatus($appointment, 'Cancelled')]);
    }

    public function complete(Request $request, Appointment $appointment)
    {
        $this->authorizeClinicAppointment($request, $appointment);

        return response()->json(['data' => $this->applyStatus($appointment, 'Completed')]);
    }

    private function applyStatus(Appointment $appointment, string $status): AppointmentResource
    {
        $appointment->update(['status' => $status]);

        $messages = [
            'Approved' => ['title' => 'Appointment Confirmed', 'message' => "Your appointment on {$appointment->appointment_date->format('Y-m-d')} at {$appointment->center->name} is confirmed."],
            'Cancelled' => ['title' => 'Appointment Cancelled', 'message' => "Your appointment on {$appointment->appointment_date->format('Y-m-d')} has been cancelled."],
            'Completed' => ['title' => 'Visit Completed', 'message' => "Your visit on {$appointment->appointment_date->format('Y-m-d')} is marked as completed. Thank you!"],
        ];

        if (isset($messages[$status])) {
            Notification::create([
                'user_id' => $appointment->user_id,
                'title' => $messages[$status]['title'],
                'message' => $messages[$status]['message'],
            ]);
        }

        return new AppointmentResource($appointment);
    }

    private function authorizeClinicAppointment(Request $request, Appointment $appointment): void
    {
        $centerIds = $request->user()->center->pluck('id');

        abort_unless($centerIds->contains($appointment->center_id), 403, 'Forbidden');
    }
}
