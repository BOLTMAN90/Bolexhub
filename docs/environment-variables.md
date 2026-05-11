# Environment Variables (Step 12)

## Required by area

- **App**
  - `NEXT_PUBLIC_APP_URL` (example: `http://localhost:3000`)

- **Supabase**
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY` (server-only; required for admin operations such as full account deletion/webhook admin updates)

- **Stripe**
  - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
  - `STRIPE_SECRET_KEY` (server-only)
  - `STRIPE_WEBHOOK_SECRET` (server-only)

## Source of truth

- Template file: `.env.example`
- Local runtime file: `.env.local` (ignored by git)
- Shared access helpers: `src/lib/env.ts`

## Validation behavior

- Missing required values throw clear startup/runtime errors via `src/lib/env.ts`.
- Supabase middleware and server/browser clients use centralized env access.
- `NEXT_PUBLIC_APP_URL` defaults to `http://localhost:3000` when omitted for local fallback.

## Setup checklist

1. Copy `.env.example` to `.env.local`.
2. Fill all required variables.
3. Restart `npm run dev` after any `.env.local` change.
