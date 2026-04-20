# Realtime API Integration Guide

This document describes how a frontend connects to the Laravel backend for authentication, leave requests, notifications, and realtime websocket delivery.

## Base URLs

Local Android emulator example:

- REST API base: `http://10.0.2.2:8000/api`
- Broadcast auth URL: `http://10.0.2.2:8000/broadcasting/auth`
- Reverb websocket host: `10.0.2.2`
- Reverb websocket port: `8080`
- Reverb key: `local-app-key`

If you are testing on a physical device, replace `10.0.2.2` with your computer LAN IP address.

## Auth Flow

The backend uses Laravel Sanctum token authentication.

Frontend flow:

1. Call `POST /api/login` or `POST /api/register`
2. Save the returned `token`
3. Send `Authorization: Bearer <token>` on every protected API request
4. Use the same bearer token for `POST /broadcasting/auth` during private channel subscription

Example auth header:

```http
Authorization: Bearer 1|exampleaccesstoken
Accept: application/json
```

## REST Endpoints

### 1. Register

`POST /api/register`

Request body:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

Success response `201`:

```json
{
  "token": "1|plainTextToken",
  "user": {
    "id": 3,
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "user"
  }
}
```

### 2. Login

`POST /api/login`

Request body:

```json
{
  "email": "user@example.com",
  "password": "password"
}
```

Success response `200`:

```json
{
  "token": "1|plainTextToken",
  "user": {
    "id": 2,
    "name": "Demo User",
    "email": "user@example.com",
    "role": "user"
  }
}
```

### 3. Current User

`GET /api/me`

Headers:

```http
Authorization: Bearer <token>
Accept: application/json
```

Success response `200`:

```json
{
  "id": 2,
  "name": "Demo User",
  "email": "user@example.com",
  "role": "user"
}
```

### 4. Logout

`POST /api/logout`

Headers:

```http
Authorization: Bearer <token>
Accept: application/json
```

Success response `200`:

```json
{
  "message": "Logged out successfully."
}
```

### 5. List Leave Requests

`GET /api/leave-requests`

Behavior:

- `admin` receives all leave requests
- `user` receives only their own leave requests

Success response `200`:

```json
[
  {
    "id": 1,
    "start_date": "2026-04-10T00:00:00.000000Z",
    "end_date": "2026-04-11T00:00:00.000000Z",
    "reason": "Medical appointment and recovery day.",
    "status": "pending",
    "decision_note": null,
    "reviewed_at": null,
    "user": {
      "id": 2,
      "name": "Demo User",
      "email": "user@example.com",
      "role": "user"
    },
    "reviewer": null
  }
]
```

### 6. Create Leave Request

`POST /api/leave-requests`

Only users can call this endpoint.

Request body:

```json
{
  "start_date": "2026-04-10",
  "end_date": "2026-04-11",
  "reason": "Medical appointment and recovery day."
}
```

Success response `201`:

```json
{
  "id": 1,
  "user_id": 2,
  "start_date": "2026-04-10T00:00:00.000000Z",
  "end_date": "2026-04-11T00:00:00.000000Z",
  "reason": "Medical appointment and recovery day.",
  "status": "pending",
  "decision_note": null,
  "reviewed_by": null,
  "reviewed_at": null,
  "created_at": "2026-04-09T10:00:00.000000Z",
  "updated_at": "2026-04-09T10:00:00.000000Z",
  "user": {
    "id": 2,
    "name": "Demo User",
    "email": "user@example.com",
    "role": "user"
  }
}
```

Side effect:

- every admin receives a realtime `notification.created` event on their private channel

### 7. Review Leave Request

`PATCH /api/leave-requests/{leaveRequestId}/status`

Only admins can call this endpoint.

Request body:

```json
{
  "status": "approved",
  "decision_note": "Approved by HR"
}
```

Valid `status` values:

- `approved`
- `rejected`

Success response `200`:

```json
{
  "id": 1,
  "start_date": "2026-04-10T00:00:00.000000Z",
  "end_date": "2026-04-11T00:00:00.000000Z",
  "reason": "Medical appointment and recovery day.",
  "status": "approved",
  "decision_note": "Approved by HR",
  "reviewed_at": "2026-04-09T10:10:00.000000Z",
  "user": {
    "id": 2,
    "name": "Demo User",
    "email": "user@example.com",
    "role": "user"
  },
  "reviewer": {
    "id": 1,
    "name": "System Admin",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

Side effect:

- the leave owner receives a realtime `notification.created` event on their private channel

### 8. List Notifications

`GET /api/notifications`

Success response `200`:

```json
[
  {
    "id": "9f2b2c1c-8a35-4c75-bdea-f3e0d2455e10",
    "type": "leave_request_submitted",
    "title": "New leave request",
    "message": "Demo User submitted a leave request from 2026-04-10 to 2026-04-11.",
    "data": {
      "type": "leave_request_submitted",
      "title": "New leave request",
      "message": "Demo User submitted a leave request from 2026-04-10 to 2026-04-11.",
      "leave_request": {
        "id": 1,
        "status": "pending",
        "reason": "Medical appointment and recovery day.",
        "start_date": "2026-04-10",
        "end_date": "2026-04-11",
        "user": {
          "id": 2,
          "name": "Demo User",
          "email": "user@example.com",
          "role": "user"
        }
      }
    },
    "read_at": null,
    "created_at": "2026-04-09T10:00:00+00:00"
  }
]
```

### 9. Mark Notification as Read

`POST /api/notifications/{notificationId}/read`

Success response `200`:

```json
{
  "id": "9f2b2c1c-8a35-4c75-bdea-f3e0d2455e10",
  "type": "leave_request_submitted",
  "title": "New leave request",
  "message": "Demo User submitted a leave request from 2026-04-10 to 2026-04-11.",
  "data": {
    "type": "leave_request_submitted",
    "title": "New leave request",
    "message": "Demo User submitted a leave request from 2026-04-10 to 2026-04-11."
  },
  "read_at": "2026-04-09T10:15:00+00:00",
  "created_at": "2026-04-09T10:00:00+00:00"
}
```

## Realtime Connection Contract

### Broadcast Auth Endpoint

`POST /broadcasting/auth`

Headers:

```http
Authorization: Bearer <token>
Accept: application/json
```

This endpoint is handled by Laravel broadcasting routes and protected by `auth:sanctum`.

### Private Channel Name

Each authenticated user can subscribe only to their own channel:

```text
private-user.notifications.{userId}
```

In Echo code, subscribe using the non-prefixed name:

```ts
echo.private(`user.notifications.${currentUser.id}`)
```

### Event Name

```text
.notification.created
```

### Event Payload Shape

```json
{
  "notification": {
    "id": "uuid-or-generated-id",
    "type": "leave_request_submitted",
    "title": "New leave request",
    "message": "Demo User submitted a leave request from 2026-04-10 to 2026-04-11.",
    "data": {
      "type": "leave_request_submitted",
      "title": "New leave request",
      "message": "Demo User submitted a leave request from 2026-04-10 to 2026-04-11.",
      "leave_request": {
        "id": 1,
        "status": "pending",
        "reason": "Medical appointment and recovery day.",
        "start_date": "2026-04-10",
        "end_date": "2026-04-11",
        "user": {
          "id": 2,
          "name": "Demo User",
          "email": "user@example.com",
          "role": "user"
        }
      }
    },
    "read_at": null,
    "created_at": "2026-04-09T10:00:00+00:00"
  }
}
```

## Frontend Reverb Setup Example

This matches the current mobile implementation.

```ts
import Echo from 'laravel-echo';
import PusherModule from 'pusher-js/react-native';

const Pusher = ((PusherModule as { Pusher?: unknown }).Pusher ?? PusherModule) as any;
(globalThis as typeof globalThis & { Pusher?: typeof Pusher }).Pusher = Pusher;

const echo = new Echo({
  broadcaster: 'reverb',
  key: 'local-app-key',
  Pusher,
  authEndpoint: 'http://10.0.2.2:8000/broadcasting/auth',
  authTransport: 'ajax',
  auth: {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  },
  wsHost: '10.0.2.2',
  wsPort: 8080,
  wssPort: 8080,
  forceTLS: false,
  enabledTransports: ['ws', 'wss'],
  disableStats: true,
});

echo.private(`user.notifications.${currentUser.id}`)
  .listen('.notification.created', (event: { notification: AppNotification }) => {
    console.log('Realtime notification', event.notification);
  });
```

## Recommended Frontend Sync Strategy

Use both realtime events and REST refresh:

1. Load dashboard data with `GET /api/leave-requests` and `GET /api/notifications` after login
2. Optimistically prepend incoming websocket notifications to local state
3. Trigger a background refresh after each websocket event to keep list data consistent
4. Mark notifications as read via `POST /api/notifications/{id}/read`

That is the same pattern already used by the current mobile app.

## Typical End-to-End Scenarios

### User submits leave request

1. User logs in
2. User calls `POST /api/leave-requests`
3. Backend stores leave request
4. Backend creates admin database notifications
5. Backend broadcasts `.notification.created` to each admin channel
6. Admin frontend receives event and updates notification UI

### Admin approves or rejects request

1. Admin logs in
2. Admin calls `PATCH /api/leave-requests/{id}/status`
3. Backend updates leave request
4. Backend creates a user database notification
5. Backend broadcasts `.notification.created` to that user channel
6. User frontend receives event and updates notification UI

## Common Errors

### `401 Unauthorized` on `/broadcasting/auth`

Cause:

- missing or invalid bearer token

Fix:

- pass the same Sanctum token used for `/api/me`

### Channel subscribes but no events arrive

Cause:

- wrong `userId` in channel name
- Reverb server not running
- wrong `wsHost` or `wsPort`

Fix:

- verify current logged-in user id
- verify `php artisan reverb:start` is running
- verify device network host mapping

### Works on emulator but not on physical device

Cause:

- still using `10.0.2.2`

Fix:

- replace all `10.0.2.2` values with your machine LAN IP in frontend config
