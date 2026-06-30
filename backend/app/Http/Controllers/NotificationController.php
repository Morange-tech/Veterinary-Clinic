<?php

namespace App\Http\Controllers;

use App\Http\Resources\NotificationResource;
use App\Models\Notification;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $notifications = $request->user()->notifications()->latest()->get();

        return response()->json(['data' => NotificationResource::collection($notifications)]);
    }

    public function recent(Request $request)
    {
        $notifications = $request->user()->notifications()->latest()->take(5)->get();

        return response()->json(['data' => NotificationResource::collection($notifications)]);
    }

    public function markRead(Request $request, Notification $notification)
    {
        if ($notification->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $notification->update(['is_read' => true]);

        return response()->json(['data' => new NotificationResource($notification)]);
    }

    public function markAllRead(Request $request)
    {
        $request->user()->notifications()->update(['is_read' => true]);

        return response()->json(['data' => ['message' => 'All notifications marked as read.']]);
    }
}
