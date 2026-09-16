# Student Manager

A Student Management web app (Next.js + Supabase). Add, view, update, delete and search students — all data lives in a Supabase Postgres database.

## 1. Create the Supabase project & table

1. Go to https://supabase.com → sign in → **New project**.
2. Once it's created, open **SQL Editor** → **New query**.
3. Paste the contents of `supabase-setup.sql` (included in this folder) and click **Run**.
   This creates the `students` table with: `id, name, roll_number, email, class, phone, created_at`.
4. Go to **Project Settings → API**. Copy:
   - **Project URL**
   - **anon public** key

## 2. Run the app locally

```bash
npm install
cp .env.local.example .env.local
```

Open `.env.local` and paste your real values:

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

Then:

```bash
npm run dev
```

Open http://localhost:3000 — try adding, editing, deleting, and searching a student to confirm it's really saving to Supabase (check the **Table Editor** in Supabase to see the rows appear).

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "Student Management app with Supabase"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/student-manager.git
git push -u origin main
```

(Create the empty repo on GitHub first via **New repository** — don't add a README there, to avoid a merge conflict.)

## 4. Deploy to Vercel

1. Go to https://vercel.com → sign in with GitHub → **Add New… → Project**.
2. Import the `student-manager` repo you just pushed.
3. In **Environment Variables**, add the same two values:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**.
5. Once it finishes, Vercel gives you a public link like `https://student-manager-yourname.vercel.app` — that's what you submit.

## Notes

- The `students` table uses a permissive Row Level Security policy (anyone with the anon key can read/write) — fine for a class assignment where there's no login system. If you later add authentication, tighten this policy.
- Search works against name, roll number, email, and class, live as you type.
