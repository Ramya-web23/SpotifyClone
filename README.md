# SoundWave

SoundWave is a full-stack music streaming platform with a modern responsive UI, persistent HTML5 audio playback, JWT authentication, MongoDB data models, playlist tools, analytics charts, and admin management surfaces. It is inspired by familiar music app workflows without using Spotify branding, logos, names, or copyrighted assets.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Context API, Recharts, Framer Motion, dnd-kit
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt
- Audio: HTML5 Audio API
- Deployment targets: Vercel for frontend, Render for backend, MongoDB Atlas for database

## Installation

```bash
npm install
npm run install:all
```

Create environment files:

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

Update `server/.env` with your MongoDB Atlas connection string and a strong `JWT_SECRET`.

Seed the database:

```bash
npm run seed
```

Run both apps:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000/api`

Demo accounts after seeding:

- User: `demo@soundwave.dev` / `password123`
- Admin: `admin@soundwave.dev` / `password123`

## Environment Variables

Frontend `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Backend `server/.env`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/soundwave
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
```

## API Endpoints

Authentication:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`

Catalog:

- `GET /api/catalog/home`
- `GET /api/catalog/songs?page=1&limit=24&genre=Pulse%20Pop&q=Drive`
- `GET /api/catalog/search?q=neon`
- `GET /api/catalog/artists/:id`
- `GET /api/catalog/albums/:id`
- `GET /api/catalog/playlists/:id`

User:

- `GET /api/user/library`
- `PATCH /api/user/profile`
- `POST /api/user/history`
- `GET /api/user/recommendations`
- `POST /api/user/likes/:type/:id`
- `POST /api/user/playlists`
- `PATCH /api/user/playlists/:id`
- `POST /api/user/playlists/:id/songs`
- `DELETE /api/user/playlists/:id/songs/:songId`
- `DELETE /api/user/playlists/:id`

Admin:

- `GET /api/admin/analytics`
- `GET /api/admin/users`
- `POST /api/admin/artists`
- `POST /api/admin/albums`
- `POST /api/admin/songs`
- `DELETE /api/admin/songs/:id`

## Deployment

Frontend on Vercel:

1. Set project root to `client`.
2. Build command: `npm run build`.
3. Output directory: `dist`.
4. Add `VITE_API_URL=https://your-render-api.onrender.com/api`.

Backend on Render:

1. Set project root to `server`.
2. Build command: `npm install`.
3. Start command: `npm start`.
4. Add `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, and `NODE_ENV=production`.

Database on MongoDB Atlas:

1. Create a cluster and database user.
2. Add your Render outbound IP or allowlist as needed.
3. Put the Atlas URI in `MONGO_URI`.
4. Run `npm run seed --prefix server` locally against Atlas or through a one-off Render job.

## Feature Coverage

- JWT sign up, login, remember me, logout, protected routes
- Home sections for trending, recently played-ready history, albums, playlists, releases, genres, and search
- Sticky audio player with play/pause, previous/next, shuffle, repeat, seek, volume, queue, fullscreen, rotating album art, equalizer, and keyboard shortcuts
- Search by song, artist, album, playlist, and genre with instant suggestions
- Artist, album, playlist, library, profile, premium, settings, admin, analytics, and custom 404 pages
- Like endpoints for songs, albums, artists, and playlists
- Listening history and recommendation endpoint based on genres/history
- Drag-and-drop playlist rearranging
- Skeletons, empty states, toasts, lazy image loading, route error boundary, and responsive layouts

## Screenshots

Add screenshots here after deployment:

- Home
- Player fullscreen
- Search
- Library
- Admin analytics
