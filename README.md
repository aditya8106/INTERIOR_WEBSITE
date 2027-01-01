# Atelier Verre — Luxury Interior Design Studio

A full-stack luxury interior design studio website built with **React**, **JavaScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, a lightweight **Express.js** REST API, and ready-to-run **Supabase** PostgreSQL & Storage SQL migrations.

## Folder Structure

```
/
├── api/
│   └── index.js               # Vercel serverless fallback entry (keeps existing links working)
├── server/                    # Standalone Express backend for Render
│   ├── server.js              # REST API, CORS allowlist, /api/health & optional Vite dev server
│   ├── auth.js                # Scrypt password hashing, Bearer sessions & Supabase JWT checks
│   ├── seedData.js            # Initial editorial seed data
│   ├── store.js               # Dual-mode store (Supabase PostgreSQL OR local JSON)
│   └── validation.js          # Zod validation schemas & URL safety helpers
├── src/                       # Frontend React + Vite app for Vercel
│   ├── assets/images/         # Bespoke architectural photography
│   ├── components/            # Navbar, Footer, CategoryGallerySection, AreaStyleExplorer, etc.
│   ├── lib/                   # API client (supports VITE_API_URL) & SEO metadata hook
│   └── pages/                 # Home, About, Services, Projects, Detail, Journal, Contact, Admin
├── supabase/                  # Ready-to-run Supabase SQL scripts
│   ├── 001_schema.sql         # Tables, indexes, constraints, triggers, RLS policies
│   ├── 002_storage.sql        # Storage bucket + media RLS policies
│   ├── 003_seed.sql           # Sample luxury portfolio, services & journal seed
│   └── README.md              # Step-by-step Supabase setup instructions
├── render.yaml                # Render Blueprint config for the backend API
└── vercel.json                # Vercel routing config for the frontend (with /api fallback)
```

## Quick Start (Local)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` (optional for local preview):
   ```bash
   cp .env.example .env
   ```
3. Run the app (port 3000):
   ```bash
   npm run dev
   ```
4. Build and run the frontend + backend together:
   ```bash
   npm run build
   npm start
   ```
5. Or run **only** the backend API (matches Render):
   ```bash
   npm run start:api
   ```

## Deploy Backend on Render + Frontend on Vercel

Your existing Vercel production links keep working without any downtime. The frontend automatically switches to your Render backend as soon as you add `VITE_API_URL` in Vercel.

### Step 1 — Deploy the Backend on Render
1. Push this repository to GitHub (make sure `.env` is **never** committed).
2. In **Render → New → Web Service** (or **Blueprint** using `render.yaml`), connect your repository.
3. Use these settings:
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm run start:api`
   - **Health Check Path**: `/api/health`
4. Add these **Environment Variables** in Render (keep secrets here only — never on Vercel):
   - `NODE_ENV` = `production`
   - `API_ONLY` = `true`
   - `FRONTEND_URL` = `https://interiorwebsite-git-main-aditya-maruthis-projects.vercel.app`
   - `CORS_ALLOWED_ORIGINS` = optional comma-separated extra domains (custom domain, etc.)
   - `SUPABASE_URL` = your Supabase project URL *(optional — leave blank to use local JSON)*
   - `SUPABASE_SERVICE_ROLE_KEY` = your Supabase **service_role** key *(optional)*
   - `SUPABASE_STORAGE_BUCKET` = `portfolio-media`
   - `ADMIN_EMAIL` = `admin@atelierverre.com`
   - `ADMIN_PASSCODE` = your chosen strong admin password
5. Deploy and open `https://YOUR-RENDER-SERVICE.onrender.com/api/health` — you should see `{"status":"ok","service":"atelier-verre-api",...}`.

### Step 2 — Connect the Frontend on Vercel
1. Open your existing project in **Vercel → Settings → Environment Variables**.
2. Add **only** this variable (do **not** add Supabase or admin keys to Vercel):
   - `VITE_API_URL` = `https://YOUR-RENDER-SERVICE.onrender.com` *(no trailing slash)*
3. Trigger a **Redeploy** in Vercel.

Nothing changes in the UI, animations, URLs, or admin sessions (sessions use `Authorization: Bearer` tokens in memory, so cross-domain Vercel → Render logins work in every browser).

## Connecting Supabase

Leave `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` blank to run immediately with the built-in JSON store (`data/atelier-store.json`).

To persist data in **Supabase**:
1. Run `supabase/001_schema.sql`, `supabase/002_storage.sql`, and `supabase/003_seed.sql` in the **Supabase SQL Editor**.
2. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `SUPABASE_STORAGE_BUCKET=portfolio-media` in `.env` (local) or Render **Environment Variables** (production).
3. Restart/redeploy the backend — it connects automatically to Supabase PostgreSQL & Storage.

## Admin Dashboard

Visit `/admin` to manage projects, multi-image galleries, services, testimonials, journal articles, and client enquiries. When `ADMIN_PASSCODE` is set in your backend environment, use that passcode to sign in.
