<?php

namespace App\Http\Controllers;

use App\Enums\LeaveRequestStatus;
use App\Events\NotificationCreated;
use App\Models\LeaveRequest;
use App\Models\User;
use App\Notifications\LeaveRequestStatusChangedNotification;
use App\Notifications\LeaveRequestSubmittedNotification;
use App\Support\NotificationPayload;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Notifications\Notification;

class LeaveRequestController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        $query = LeaveRequest::query()
            ->with(['user:id,name,email,role', 'reviewer:id,name,email,role'])
            ->latest();

        if (! $user->isAdmin()) {
            $query->where('user_id', $user->id);
        }

        return response()->json($query->get());
    }

    public function store(Request $request): JsonResponse
    {
        $user = $request->user();

        abort_unless($user->isUser(), 403, 'Only users can create leave requests.');

        $validated = $request->validate([
            'start_date' => ['required', 'date'],
            'end_date' => ['required', 'date', 'after_or_equal:start_date'],
            'reason' => ['required', 'string', 'max:1000'],
        ]);

        $leaveRequest = LeaveRequest::query()->create([
            'user_id' => $user->id,
            'start_date' => $validated['start_date'],
            'end_date' => $validated['end_date'],
            'reason' => $validated['reason'],
            'status' => LeaveRequestStatus::PENDING,
        ])->load('user');

        User::query()
            ->admins()
            ->get()
            ->each(function (User $admin) use ($leaveRequest): void {
                $this->notifyRecipient($admin, new LeaveRequestSubmittedNotification($leaveRequest));
            });

        return response()->json($leaveRequest, 201);
    }

    public function updateStatus(Request $request, LeaveRequest $leaveRequest): JsonResponse
    {
        $admin = $request->user();

        abort_unless($admin->isAdmin(), 403, 'Only admins can review leave requests.');

        $validated = $request->validate([
            'status' => ['required', 'in:approved,rejected'],
            'decision_note' => ['nullable', 'string', 'max:1000'],
        ]);

        if ($leaveRequest->status !== LeaveRequestStatus::PENDING) {
            return response()->json([
                'message' => 'This leave request has already been reviewed.',
            ], 422);
        }

        $leaveRequest->fill([
            'status' => $validated['status'],
            'decision_note' => $validated['decision_note'] ?? null,
            'reviewed_by' => $admin->id,
            'reviewed_at' => now(),
        ])->save();

        $leaveRequest->load(['user', 'reviewer']);

        $this->notifyRecipient($leaveRequest->user, new LeaveRequestStatusChangedNotification($leaveRequest));

        return response()->json($leaveRequest);
    }

    private function notifyRecipient(User $recipient, Notification $notification): void
    {
        $payload = NotificationPayload::fromNotification(
            notification: $notification,
            notifiable: $recipient,
            data: $notification->toArray($recipient),
        );

        $recipient->notify($notification);

        event(new NotificationCreated(
            userId: $recipient->id,
            notification: $payload,
        ));
    }
}