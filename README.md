# CulturaX – AR Cultural Heritage & Travel Helper Portal

CulturaX is a premium React + Vite + Tailwind frontend combined with a secure Node.js, Express, and MongoDB backend. It converts the provided landing-page design into a component-driven SPA, adds JWT authentication, quiz gameplay, leaderboards, feedback management, admin authoring tools, and a react-three-fiber background that loads an FBX model with graceful mobile fallbacks.

## Project Structure

```
culturax/
├── frontend/               # React + Vite + Tailwind client
│   ├── src/
│   │   ├── pages/          # Router pages (Home, Auth, Profile, Quiz, Admin…)
│   │   ├── sections/       # Home page sections converted from index.html
│   │   ├── components/     # Shared UI, background effects, charts
│   │   ├── context/        # Auth provider with JWT handling
│   │   └── services/       # Axios API clients
│   └── .env.example        # `VITE_API_BASE_URL`
├── backend/                # Express + MongoDB API
│   ├── src/
│   │   ├── models/         # User, Quiz, Question, Attempt, Feedback
│   │   ├── controllers/    # Auth, Quiz, Leaderboard, Profile, Feedback, Admin
│   │   ├── routes/         # API route modules
│   │   ├── middleware/     # Auth guards, validators, error handler
│   │   ├── seed/           # Seed runner + sample data
│   │   └── scripts/        # `seed.js` helper
│   └── .env.example        # Server environment template
└── postman/CulturaX.postman_collection.json
```

## Prerequisites

- Node.js 18+
- MongoDB instance (local or Atlas)

## Backend Setup

```bash
cd backend
cp .env.example .env             # update Mongo URI + JWT secret
npm install
npm run dev                      # starts Express on http://localhost:5000
```

Seed the database with sample users/quizzes/questions/feedback:

```bash
npm run seed
```

## Frontend Setup

```bash
cd frontend
cp .env.example .env             # ensure VITE_API_BASE_URL points to backend /api
npm install
npm run dev                      # launches Vite on http://localhost:5173
```

The React app uses React Router, Zustand-like AuthContext, React Query, Recharts, and react-three-fiber (FBXLoader) to recreate the parallax + fog + holo-particle aesthetic from the HTML reference.

## Postman Collection

Import `postman/CulturaX.postman_collection.json` to quickly hit:

- Auth (`/auth/register`, `/auth/login`, `/auth/me`)
- Quizzes (list, detail, create, add question, attempt, submit)
- Leaderboard (`/leaderboard`)
- Profile (`/users/profile`, `/users/profile/stats`, `/users/attempts/recent`)
- Feedback (`/feedback`)
- Admin controls + seeding (`/admin/stats`, `/admin/seed`)

Set the `baseUrl` variable (defaults to `http://localhost:5000/api`).

## 3D Background + Effects

- `Atmosphere` component reproduces fog layers, neon grid, and holo particles with requestAnimationFrame-driven parallax.
- `AuroraScene` uses `@react-three/fiber` + `@react-three/drei` to load a lightweight FBX via `FBXLoader`. A gradient fallback automatically displays on smaller screens.
- All theme elements follow the luxe dark-navy + gold glassmorphism brief.

## Available Scripts

- `backend`
  - `npm run dev` – start API with nodemon
  - `npm start` – production start
  - `npm run seed` – reset + seed MongoDB with sample data
- `frontend`
  - `npm run dev` – Vite dev server
  - `npm run build` – production build
  - `npm run preview` – preview built assets

## Notes

- Protected routes (Profile, Quiz Play, Admin) enforce JWT auth in both frontend routing and backend middleware.
- Charts on the Profile page use Recharts with graceful fallback data when fresh stats are unavailable.
- Feedback listing is admin-only; all users can submit via the public endpoint.
- Replace the demo FBX link (`Knight.fbx`) with your own asset by updating `AuroraScene.jsx`.

