# Supabase Integration Checklist (Step 14)

This checklist is for local validation only (no deployment required).

## 1) Configure credentials

1. Create/open your Supabase project.
2. Copy values from **Project Settings -> API**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only)
3. Add them to `.env.local`.
4. Restart the app: `npm run dev`.

## 2) Apply database schema and RLS

Run the SQL below in Supabase SQL Editor:

- `supabase/setup_all.sql`

This sets up schema, core tables, and policies required by auth/profile/products/cart/order flows.

## 3) Run health verification

With `npm run dev` running, execute:

- `npm run verify:supabase`

The script calls `GET /api/health/supabase` and validates:

- auth session client is reachable
- `products` table public read check
- optional admin check (`profiles` read) when service role key is configured

## 4) Smoke-test auth + profile flow

1. Open `/auth/signup` and create a user.
2. Confirm redirect to `/dashboard`.
3. Open `/profile` and update profile fields.
4. Log out and log in again.
5. Confirm profile data persists.

## 5) Smoke-test cart + checkout dependency on Supabase

1. Add products to cart (`/products` -> product detail -> add to cart).
2. Open `/cart` and confirm totals.
3. Click checkout (requires auth).
4. Confirm order pending record is created (Supabase `orders`/`order_items`).

## Troubleshooting

- Missing env errors: verify `.env.local` keys and restart dev server.
- Health endpoint failure: inspect `/api/health/supabase` JSON details.
- Admin check fails: verify `SUPABASE_SERVICE_ROLE_KEY` is correct and server-only.
