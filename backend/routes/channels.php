<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::routes(['middleware' => ['auth:sanctum']]);

Broadcast::channel('user.notifications.{targetUserId}', function ($user, int $targetUserId): bool {
    return (int) $user->id === $targetUserId;
});