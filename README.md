# Atelier Verre — Luxury Interior Design Studio

A full-stack luxury interior design studio website built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, a lightweight **Express.js** REST API, and ready-to-run **Supabase** PostgreSQL & Storage SQL migrations.

## Folder Structure

```
/
├── supabase/                  # Ready-to-run Supabase SQL scripts
│   ├── 001_schema.sql         # Tables, indexes, constraints, triggers, RLS policies
│   ├── 002_storage.sql        # Storage bucket + media RLS policies
│   ├── 003_seed.sql           # Sample luxury portfolio, services & journal seed
│   └── README.md              # Step-by-step Supabase setup instructions
├── server/                    # Lightweight Express backend modules
│   ├── auth.js                # Scrypt password hashing, session & Supabase JWT checks
│   ├── seedData.js            # Initial editorial seed data
│   ├── store.js               # Dual-mode store (Supabase PostgreSQL OR local JSON)
│   └── validation.js          # Zod validation schemas & URL safety helpers
├── server/
│   ├── server.js              # Express server with Vite middleware & REST APIs
│   ├── auth.js                # Authentication helpers
│   ├── store.js               # Supabase/local data store
│   └── validation.js          # API validation schemas
└── src/
    ├── assets/images/         # Generated bespoke architectural photography
    ├── components/            # CustomCursor, ParallaxFrame, Navbar, Footer, etc.
    ├── lib/                   # Typed API client & dynamic SEO metadata hook
    ├── pages/                 # Home, About, Services, Projects, Detail, Journal, Contact, Admin
    └── types/                 # Shared TypeScript models
```

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` (optional for local preview):
   ```bash
   cp .env.example .env
   ```
3. Run the development server (port 3000):
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Connecting Supabase

Leave `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` blank to run immediately with the built-in lightweight JSON store (`data/atelier-store.json`).

To switch to **Supabase**:
1. Run `supabase/001_schema.sql`, `supabase/002_storage.sql`, and `supabase/003_seed.sql` in the **Supabase SQL Editor**.
2. Add your credentials to `.env`:
   ```env
   SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   SUPABASE_STORAGE_BUCKET=portfolio-media
   ```
3. Restart the server — the backend connects automatically to Supabase PostgreSQL & Storage.

## Admin Dashboard

Visit `/admin` to manage projects, multi-image galleries, services, testimonials, journal articles, and client enquiries. On first run without `ADMIN_PASSCODE` configured, create your studio admin password directly in the setup form.

## Separate frontend and backend deployment

The Express API can be deployed separately on Render:

1. Set `FRONTEND_URL` on Render to the exact frontend origin, for example:
   ```env
   FRONTEND_URL=https://interiorwebsite-git-main-aditya-maruthis-projects.vercel.app
   ```
2. Set `VITE_API_URL` in the Vercel frontend environment to the Render API origin, for example:
   ```env
   VITE_API_URL=https://interior-website-c6a9.onrender.com
   ```
   The production client defaults to this Render URL if `VITE_API_URL` is unset.
3. Redeploy the frontend after changing its environment. Additional frontend origins can be added to `CORS_ALLOWED_ORIGINS` as a comma-separated list.
