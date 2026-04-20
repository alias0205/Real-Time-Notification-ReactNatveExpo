# Mobile Web Notification

This workspace contains a Laravel backend and an Expo React Native mobile app for a leave-request notification flow.

## What is implemented

- User authentication with Laravel Sanctum tokens
- Two roles: `admin` and `user`
- User creates a leave request
- Admin receives a real-time notification for the new leave request
- Admin approves or rejects the request
- User receives a real-time notification for the decision
- Notification history is stored in the database and shown in the mobile app

## Workspace structure

- `backend` Laravel API, MySQL, Sanctum, Reverb
- `mobile` Expo React Native client

## Backend setup

1. Create a MySQL database named `mobile_web_notification`.
2. Update `backend/.env` if your MySQL credentials are different.
3. Install PHP dependencies if needed:

```powershell
cd backend
composer install
```

4. Run migrations and seed demo accounts:

```powershell
php artisan migrate --seed
```

5. Start the API server:

```powershell
php artisan serve
```

6. Start the Reverb websocket server in a second terminal:

```powershell
php artisan reverb:start
```

## Mobile setup

1. Open `mobile/src/config.ts`.
2. Set the API host and Reverb host for your target device:

- Android emulator: keep `10.0.2.2`
- Physical device: replace `10.0.2.2` with your computer LAN IP

3. Install mobile dependencies if needed:

```powershell
cd mobile
npm install
```

4. Start Expo:

```powershell
npx expo start
```

## Demo accounts

- Admin: `admin@example.com` / `password`
- User: `user@example.com` / `password`

## Main API routes

- `POST /api/login`
- `POST /api/register`
- `GET /api/me`
- `GET /api/leave-requests`
- `POST /api/leave-requests`
- `PATCH /api/leave-requests/{id}/status`
- `GET /api/notifications`
- `POST /api/notifications/{id}/read`

## Real-time channel

Each signed-in user subscribes to:

- `private-user.notifications.{userId}`

That keeps notifications role-aware without duplicating messages across multiple admins.

## API documentation

For the full REST and websocket contract used by the frontend, see `docs/realtime-api.md`.