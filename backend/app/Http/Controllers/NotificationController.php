<?php

namespace App\Http\Controllers;

use App\Support\NotificationPayload;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $notifications = $request->user()
            ->notifications()
            ->latest()
            ->get()
            ->map(fn ($notification) => NotificationPayload::fromDatabaseNotification($notification));

        return response()->json($notifications);
    }

    public function markRead(Request $request, string $notificationId): JsonResponse
    {
        $notification = $request->user()->notifications()->findOrFail($notificationId);

        if (! $notification->read_at) {
            $notification->markAsRead();
        }

        return response()->json(NotificationPayload::fromDatabaseNotification($notification->fresh()));
    }
}