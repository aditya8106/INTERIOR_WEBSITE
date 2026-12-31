# Atelier Verre — Supabase Database Setup

These SQL files create the complete PostgreSQL schema, Row Level Security (RLS) policies, Storage bucket, and sample editorial content for **Atelier Verre**.

## Quick Setup (3 Steps)

1. Open your **Supabase Dashboard** → **SQL Editor** → **New Query**.
2. Run each file **in order**:
   1. `001_schema.sql` — Creates all 7 tables (`admins`, `projects`, `project_images`, `services`, `testimonials`, `blog_posts`, `enquiries`), foreign keys, indexes, `updated_at` triggers, and RLS policies.
   2. `002_storage.sql` — Creates the public-read `portfolio-media` storage bucket with admin-only upload/update/delete policies.
   3. `003_seed.sql` — Inserts sample luxury projects, services, testimonials, and journal posts. (Update the admin email inside `003_seed.sql` to match your Supabase Auth account!)
3. Copy your project credentials from **Settings → API** into `.env`:

```env
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
SUPABASE_STORAGE_BUCKET=portfolio-media
```

> **Security Note:** Never prefix `SUPABASE_SERVICE_ROLE_KEY` with `VITE_`. It belongs strictly on the Node.js Express server (`server.ts`).

## Creating Your First Admin User

1. Go to **Authentication → Users** in your Supabase Dashboard.
2. Create a user with your email & password.
3. Add that email to `public.admins`:

```sql
INSERT INTO public.admins (auth_user_id, name, email, role)
SELECT id, 'Studio Director', email, 'super_admin'
FROM auth.users
WHERE email = 'your-email@domain.com'
ON CONFLICT (email) DO UPDATE SET auth_user_id = EXCLUDED.auth_user_id;
```

Once `.env` is configured and the server restarts, the Express backend automatically switches from lightweight local JSON storage to live Supabase PostgreSQL & Storage.
