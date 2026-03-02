# Beatslot Admin

Admin dashboard for Beatslot with real backend auth and live user metrics.

## Stack
- Next.js (Pages Router)
- TypeScript
- Mantine + Tailwind
- Yarn

## Setup
1. Copy env file:
   - `cp .env.example .env`
2. Set backend URL (if different from local default):
   - `NEXT_PUBLIC_API_BASE_URL`
3. Install dependencies:
   - `yarn install`
4. Start app:
   - `yarn dev`
   - Admin runs on `http://localhost:4000`

## Routes
- `/login` - Admin login (`AuthLayout`)
- `/dashboard` - Live overview metrics (`DashboardLayout`)
- `/users` - Live users table with search
- `/analytics` - Analytics snapshot
- `/settings` - Admin preferences UI

## Backend Contract
- `POST /api/admin/login`
- `GET /api/admin/overview`
- `GET /api/admin/users?search=&page=&limit=`

Auth token is stored in `localStorage` and sent as `Authorization: Bearer <token>`.
