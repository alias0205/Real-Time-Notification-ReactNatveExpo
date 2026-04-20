<?php

namespace App\Notifications;

use App\Models\LeaveRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class LeaveRequestStatusChangedNotification extends Notification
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
        $leaveRequest = $this->leaveRequest->loadMissing(['user', 'reviewer']);

        return [
            'type' => 'leave_request_status_changed',
            'title' => sprintf('Leave request %s', ucfirst($leaveRequest->status->value)),
            'message' => sprintf(
                'Your leave request from %s to %s was %s by %s.',
                $leaveRequest->start_date->format('Y-m-d'),
                $leaveRequest->end_date->format('Y-m-d'),
                $leaveRequest->status->value,
                $leaveRequest->reviewer?->name ?? 'an admin',
            ),
            'leave_request' => [
                'id' => $leaveRequest->id,
                'status' => $leaveRequest->status->value,
                'reason' => $leaveRequest->reason,
                'decision_note' => $leaveRequest->decision_note,
                'start_date' => $leaveRequest->start_date->format('Y-m-d'),
                'end_date' => $leaveRequest->end_date->format('Y-m-d'),
                'reviewer' => $leaveRequest->reviewer ? [
                    'id' => $leaveRequest->reviewer->id,
                    'name' => $leaveRequest->reviewer->name,
                    'email' => $leaveRequest->reviewer->email,
                    'role' => $leaveRequest->reviewer->role->value,
                ] : null,
            ],
        ];
    }
}