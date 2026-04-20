<?php

namespace App\Support;

use Illuminate\Notifications\DatabaseNotification;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Str;

class NotificationPayload
{
    /**
     * @return array<string, mixed>
     */
    public static function fromDatabaseNotification(DatabaseNotification $notification): array
    {
        return [
            'id' => $notification->id,
            'type' => $notification->data['type'] ?? $notification->type,
            'title' => $notification->data['title'] ?? 'Notification',
            'message' => $notification->data['message'] ?? null,
            'data' => $notification->data,
            'read_at' => $notification->read_at?->toIso8601String(),
            'created_at' => $notification->created_at?->toIso8601String(),
        ];
    }

    /**
     * @param array<string, mixed> $data
     * @return array<string, mixed>
     */
    public static function fromNotification(Notification $notification, object $notifiable, array $data): array
    {
        return [
            'id' => $notification->id ?? (string) Str::uuid(),
            'type' => $data['type'] ?? $notification::class,
            'title' => $data['title'] ?? 'Notification',
            'message' => $data['message'] ?? null,
            'data' => $data,
            'read_at' => null,
            'created_at' => now()->toIso8601String(),
        ];
    }
}