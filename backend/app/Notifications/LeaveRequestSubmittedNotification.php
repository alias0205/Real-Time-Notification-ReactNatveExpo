<?php

namespace App\Notifications;

use App\Models\LeaveRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class LeaveRequestSubmittedNotification extends Notification
{
    use Queueable;

    public function __construct(private readonly LeaveRequest $leaveRequest)
    {
    }

    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        $leaveRequest = $this->leaveRequest->loadMissing('user');

        return [
            'type' => 'leave_request_submitted',
            'title' => 'New leave request',
            'message' => sprintf(
                '%s submitted a leave request from %s to %s.',
                $leaveRequest->user->name,
                $leaveRequest->start_date->format('Y-m-d'),
                $leaveRequest->end_date->format('Y-m-d'),
            ),
            'leave_request' => [
                'id' => $leaveRequest->id,
                'status' => $leaveRequest->status->value,
                'reason' => $leaveRequest->reason,
                'start_date' => $leaveRequest->start_date->format('Y-m-d'),
                'end_date' => $leaveRequest->end_date->format('Y-m-d'),
                'user' => [
                    'id' => $leaveRequest->user->id,
                    'name' => $leaveRequest->user->name,
                    'email' => $leaveRequest->user->email,
                    'role' => $leaveRequest->user->role->value,
                ],
            ],
        ];
    }
}