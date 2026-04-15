# Smart Support AI

Smart Support AI is a production-oriented customer support ticketing system built with Next.js App Router, Supabase, and Gemini AI. It captures inbound issues, triages them automatically, drafts a support reply, and gives teams a clean dashboard for reviewing and resolving tickets.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS |
| Database | Supabase Postgres |
| AI | Google Gemini 1.5 Flash |
| UI | shadcn-style component primitives |

## Architecture

```text
┌───────────────┐      POST /api/tickets      ┌────────────────────┐
│ Submit Form   │ ─────────────────────────▶ │ Next.js Route API  │
└──────┬────────┘                             └─────────┬──────────┘
       │                                                │
       │                           insert/read/update   │
       │                                                ▼
       │                                         ┌──────────────┐
       │                                         │ Supabase DB  │
       │                                         └──────┬───────┘
       │                                                │
       │                               async analysis   │
       ▼                                                ▼
┌───────────────┐                               ┌─────────────────┐
│ Dashboard UI  │ ◀──────────────────────────── │ Gemini 1.5 Flash│
└───────────────┘                               └─────────────────┘
```

## Setup

1. Clone the repository.
2. Create `.env.local` from `.env.example`.
3. Paste the Supabase SQL below into the Supabase SQL editor.
4. Start the app with `npm run dev`.

```bash
git clone <your-repo-url>
cd Hyperface
cp .env.example .env.local
npm run dev
```

## Supabase SQL

```sql
create extension if not exists pgcrypto;

create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  description text not null,
  category text not null default 'PROCESSING',
  ai_reply text,
  confidence float,
  status text not null default 'OPEN',
  created_at timestamptz not null default now()
);

alter table public.tickets enable row level security;

create policy "Allow demo reads"
on public.tickets
for select
using (true);

create policy "Allow demo inserts"
on public.tickets
for insert
with check (true);

create policy "Allow demo updates"
on public.tickets
for update
using (true)
with check (true);
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/tickets` | Fetch all tickets with optional `status` and `category` filters |
| `POST` | `/api/tickets` | Create a new ticket and trigger async AI processing |
| `GET` | `/api/tickets/[id]` | Fetch a single ticket by UUID |
| `POST` | `/api/tickets/[id]/status` | Update ticket status to `OPEN` or `RESOLVED` |
| `POST` | `/api/tickets/[id]/reply` | Update the saved AI reply |

## Folder Structure

```text
app/
  api/
    tickets/
      [id]/
        reply/
        status/
  submit/
  tickets/
components/
  ui/
lib/
```

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous public key |
| `GEMINI_API_KEY` | Server-side Gemini API key |

## Deployment

### Vercel

1. Import the repository into Vercel.
2. Add the environment variables from `.env.example`.
3. Deploy with the default Next.js build command.

### Supabase

1. Create a new Supabase project.
2. Run the SQL in the previous section.
3. Copy the project URL and anon key into Vercel and local `.env.local`.

## Design Decisions

1. The dashboard uses server-rendered data with client-side URL filters so the first paint is fast and direct-linkable.
2. AI categorization runs asynchronously after ticket creation so form submission stays responsive and feels production-ready.
3. The UI leans on typography, spacing, and restrained surfaces instead of heavy gradients so the product feels intentional and operational.
