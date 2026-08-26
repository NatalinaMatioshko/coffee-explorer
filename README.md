# Coffee Explorer

> _Every bean tells a story_

Specialty-coffee SPA with a Node.js + MongoDB API in a monorepo.

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 7, Tailwind 4, React Router 7, Zustand, Framer Motion |
| Backend | Express, TypeScript, Mongoose, JWT, bcrypt, Zod |
| Database | MongoDB |

## Features

- Auth (register / login) with JWT
- Catalog of beans and recipes from MongoDB
- Per-user favorites and cart
- Place order (saved to MongoDB, no payment gateway)
- Contact form messages stored in MongoDB
- RSS coffee news (frontend) and Google Maps contacts

## Requirements

- Node.js >= 18
- MongoDB locally (`mongodb://127.0.0.1:27017`) or Atlas URI

## Setup

```bash
git clone https://github.com/NatalinaMatioshko/coffee-explorer.git
cd coffee-explorer
npm install
cd server && npm install && cd ..
```

Copy env files:

```bash
cp .env.example .env
cp server/.env.example server/.env
```

Set at least:

- Root `.env`: `VITE_API_URL=http://localhost:3000` (and optional `VITE_GOOGLE_MAPS_API_KEY`)
- `server/.env`: `MONGODB_URI`, `JWT_SECRET`, `PORT=3000`, `CLIENT_ORIGIN=http://localhost:5173`

Seed catalog from `public/beans.json` and `public/recipes.json`:

```bash
npm run seed
```

## Run

Terminal 1 — API:

```bash
npm run dev:server
```

Terminal 2 — Vite:

```bash
npm run dev
```

Open http://localhost:5173

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` / `dev:client` | Vite frontend |
| `npm run dev:server` | Express API (tsx watch) |
| `npm run seed` | Upsert beans/recipes into MongoDB |
| `npm run build` | Frontend production build |
| `npm run build:server` | Compile server TypeScript |
| `npm run lint` | ESLint |

## API overview

- `POST /api/auth/register` · `POST /api/auth/login` · `GET /api/auth/me`
- `GET /api/beans` · `GET /api/beans/:id`
- `GET /api/recipes` · `GET /api/recipes/:id`
- `GET|POST /api/favorites` · `DELETE /api/favorites/:type/:id`
- `GET /api/cart` · cart item mutate routes · `DELETE /api/cart`
- `POST|GET /api/orders`
- `POST /api/contacts`
- `GET /api/health`

Images stay under `public/coffees` and `public/recipes`; DB stores relative paths.

## Author

**Natalia Matioshko** — [GitHub](https://github.com/NatalinaMatioshko)
