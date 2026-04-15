# Prime Gym Frontend Prototype

This is a mobile-first React/Vite frontend prototype for the **member viewpoint** shown in the supplied mockups.

## Included screens
- `/login`
- `/signup`
- `/signup/plans`
- `/home`
- `/branches`
- `/exercises`
- `/me`

## Backend alignment
A lightweight API layer is included in `src/services/api.js` based on your endpoint structure:

- `POST /signUp`
- `GET /signUp/plans`
- `POST /login`
- `GET /home`
- `GET /branches`
- `GET /branches/qr`
- `GET /branches/trainers`
- `GET /me`
- `GET /me/measurements`
- `PUT /me/measurements`
- `GET /me/attendance`
- `GET /workout_programs`

## Middleware assumptions reflected
- Authentication middleware
- Role check middleware for `member` and `employee`
- Employee hierarchy idea retained in architecture notes: `worker`, `reception`, `manager`
- Log events intended for workouts/attendance flow

## Run locally
```bash
npm install
npm run dev
```

## Notes
- Current UI uses mock data from `src/data/mockData.js`
- Styling is intentionally close to the provided dark neon visual direction
- This ZIP currently focuses on the **member-facing frontend** only
- Employee panel can be added as a separate route group later, which is the clean move architecturally
