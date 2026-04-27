# Job Listings SaaS

A clean, professional job listings platform built with **Next.js 14**, **Tailwind CSS**, and **Supabase** (PostgreSQL). No authentication required — anyone can create, view, edit, and delete job listings.

---

## Features

- 📋 **Browse listings** with category filters and status filters
- 🔍 **Search** by job title, company, or location
- ➕ **Post jobs** with title, company, description, category, location, salary, and status
- ✏️ **Edit** existing listings
- 🗑️ **Delete** listings with confirmation
- 🏷️ **Categories**: Engineering, Design, Marketing, Sales, Finance, Operations, Customer Support, HR, Product, Other
- 🔖 **Statuses**: Active, Inactive, Filled

---

## Tech Stack

| Layer      | Technology        |
|------------|-------------------|
| Frontend   | Next.js 14 (App Router) + React 18 |
| Styling    | Tailwind CSS      |
| Database   | Supabase (PostgreSQL) |
| Hosting    | Vercel / Coolify / Docker |

---

## Local Development

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd job-listings-saas
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Find these values in your Supabase dashboard under **Project Settings → API**.

### 3. Set Up the Database

Open your **Supabase SQL Editor** (or use the Database panel in Summon) and run:

```
supabase/migrations/001_init.sql
```

This will:
- Create the `categories` and `listings` tables
- Seed 10 default categories
- Enable Row Level Security (RLS) with anonymous read/write policies

### 4. Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deployment

### Vercel

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

### Docker / Coolify

The app ships a multi-stage `Dockerfile` with `output: 'standalone'`.

**Important:** `NEXT_PUBLIC_*` variables are inlined at **build time**. In Coolify, add them as environment variables and mark them as **available at build time** (build args), then rebuild the image.

```bash
docker build \
  --build-arg NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co \
  --build-arg NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key \
  -t job-listings-saas .

docker run -p 3000:3000 job-listings-saas
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Your Supabase anon/public API key |

---

## Database Schema

### `categories`
| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `name` | TEXT | Unique category name |
| `created_at` | TIMESTAMPTZ | Auto-set |

### `listings`
| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `title` | TEXT | Job title |
| `company` | TEXT | Company name |
| `description` | TEXT | Full job description |
| `category_id` | UUID | FK → categories |
| `location` | TEXT | Optional |
| `salary` | TEXT | Optional, free-form (e.g. `$80k–$120k`) |
| `status` | TEXT | `active`, `inactive`, or `filled` |
| `created_at` | TIMESTAMPTZ | Auto-set |
| `updated_at` | TIMESTAMPTZ | Updated on edit |

---

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Listings homepage
│   ├── globals.css         # Tailwind + global styles
│   └── listings/
│       ├── new/page.tsx    # Create listing
│       └── [id]/
│           ├── page.tsx    # Listing detail
│           └── edit/page.tsx # Edit listing
├── components/
│   └── ListingForm.tsx     # Shared create/edit form
├── lib/
│   ├── api.ts              # Supabase data layer
│   ├── constants.ts        # Status/category color maps
│   └── supabase.ts         # Supabase client
├── types/
│   └── index.ts            # Shared TypeScript types
└── supabase/
    └── migrations/
        └── 001_init.sql    # Schema + seed + RLS
```
