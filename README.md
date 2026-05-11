# bolexhub

Modern multi-age fashion eCommerce platform built with Next.js App Router, TypeScript, Tailwind CSS, Supabase, and Stripe.

## Step 2 implemented

- Supabase authentication: sign up, login, logout
- Protected routes: `/dashboard`, `/profile`, `/checkout`
- Profile CRUD:
  - create profile (auto-created on first protected page load)
  - view profile
  - update profile (`name`, `email`, `avatar_url`, `address`)
  - delete account (soft delete by default, full auth deletion with service role key)
- Shared zod validation for auth/profile payloads

## Step 3 implemented

- Product categories: `kids`, `teen`, `youth`, `adult`
- Product listing page with category filtering: `/products`
- Dynamic product detail page: `/products/[id]`
- Product fields: image, name, price, description, category
- Featured product support on homepage
- Add-to-cart control (quantity selector + localStorage feedback)

## Step 4 implemented

- Zustand cart store with local persistence and hydration-safe behavior
- Cart capabilities:
  - add item
  - remove item
  - update quantity (bounded to valid ranges)
  - clear cart
- Cart summary:
  - total item count
  - subtotal calculation
- Cart page UI at `/cart`

## Step 5 implemented

- Homepage composition updated to planned structure:
  - `HeroSection` with male/female model visuals
  - `FeaturedCarousel` with auto-scroll + manual controls + pause on hover
  - category highlight section
- Sticky reusable `Navbar` with:
  - logo
  - category links
  - cart badge/link
  - user actions
- Reusable shared components introduced:
  - `ProductGrid`
  - `CategoryPills`
  - `AuthForm` and `ProfileForm` retained and integrated
- Basic reusable UI primitives added:
  - `Button`, `Card`, `Badge`, `Skeleton`

## Step 6 implemented

- Product listing enhancements:
  - featured-product toggle (`Featured only`)
  - price-range filter chips (`Under $75`, `$75-$150`, `$150+`)
- Dynamic product details enhancements:
  - related products section by category
  - complete product detail rendering with add-to-cart feedback and quantity control
- Product data flow supports:
  - category filtering
  - featured filtering
  - price-range filtering
- Performance-oriented product rendering:
  - Next/Image usage across listing/detail/featured surfaces
  - page revalidation for product pages

## Step 7 implemented

- Cart state continues with Zustand + hydration-safe persistence.
- Cart integrity protections:
  - quantity clamping
  - item normalization to prevent duplicate state drift
- Optional logged-in sync:
  - guest cart merges into backend `cart_items` on auth success
  - non-blocking behavior if backend sync table is not set yet
- Added API route:
  - `POST /api/cart/merge`
- Added Supabase SQL:
  - `supabase/step-7-cart-sync.sql`

## Step 8 implemented

- Stripe checkout flow:
  - `POST /api/checkout/session` creates Stripe Checkout Session
  - server-side cart validation against active products/prices
- Order lifecycle:
  - pending order + order_items created before checkout redirect
  - Stripe session id stored on order
  - webhook updates order status (`paid` / `cancelled`)
- Checkout UX:
  - cart "Proceed to Checkout" now starts real Stripe flow
  - success page: `/checkout/success`
  - cancel page: `/checkout/cancel`
- Security:
  - Stripe secrets are server-only
  - webhook signature verification via `STRIPE_WEBHOOK_SECRET`

## Step 9 implemented

- Responsive and interaction polish:
  - maintained mobile-first responsive layouts and product grids
  - improved keyboard focus visibility globally
- Subtle animations with accessibility guardrails:
  - Framer Motion transitions added to hero, featured carousel, and product cards
  - reduced-motion preference respected (`prefers-reduced-motion`)
- Accessibility improvements:
  - added skip link to main content
  - explicit navigation landmark labeling (`aria-label`)
  - carousel semantics and button aria labels
  - auth error messages now use `role="alert"` + `aria-live`

## Step 10 implemented

- Quality toolchain:
  - strict TS check script: `npm run typecheck`
  - ESLint script: `npm run lint`
  - Prettier config + checks: `npm run format` / `npm run format:check`
- Unit tests (Vitest):
  - cart store utilities (`normalizeCartItems`, totals)
  - currency formatter utility
- Integration tests (Vitest):
  - auth route protection middleware redirects
  - cart merge API route auth + upsert behavior
- E2E smoke test (Playwright):
  - purchase-path surface coverage for `/`, `/products`, `/cart`
- Performance baseline:
  - Lighthouse report script: `npm run perf:lighthouse`

## Step 11 implemented

- Delivery milestones are now tracked in-repo:
  - `docs/delivery-plan.md` maps all 8 phases to status and exit criteria
  - `docs/release-gates.md` defines release-ready quality/product/ops checks
- RC framing added:
  - phases 1-6 marked as delivered baseline
  - phase 7 marked optional/in-progress (bonus scope)
  - phase 8 tracked as in-progress documentation hardening

## Step 12 implemented

- Environment-variable plan is now standardized and documented:
  - `.env.example` includes all planned keys, including `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
  - `docs/environment-variables.md` defines required vars by domain (App/Supabase/Stripe)
- Runtime validation is centralized in `src/lib/env.ts`:
  - consistent required/optional env access
  - clear error messages for missing required keys
- Middleware now uses shared env access (`getSupabasePublicEnv`) instead of direct `process.env` usage

## Step 14 implemented

- Supabase integration checklist is now fully documented for local verification:
  - `docs/supabase-integration-checklist.md`
- Health verification is executable:
  - `npm run verify:supabase` calls `/api/health/supabase`
  - endpoint now validates auth connectivity, public `products` read, and optional admin `profiles` read (when service role is configured)
- Checklist now includes end-to-end smoke path for auth/profile/cart/checkout dependencies on Supabase

## Setup

1. Copy `.env.example` to `.env.local` and fill values:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (optional but required for permanent auth user deletion)
   - `NEXT_PUBLIC_APP_URL` (e.g. `http://localhost:3000`)
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
2. In Supabase SQL Editor, run `supabase/setup_all.sql` (single all-in-one setup).
3. Install and run:
   - `npm install`
   - `npm run dev`
4. For Stripe webhooks in local dev, forward events to:
   - `http://localhost:3000/api/stripe/webhook`

## Supabase connection checklist

1. Create a Supabase project.
2. Open **Project Settings -> API** and copy:
   - Project URL -> `NEXT_PUBLIC_SUPABASE_URL`
   - anon public key -> `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - service_role key -> `SUPABASE_SERVICE_ROLE_KEY` (server-only)
3. Add these values to `.env.local`.
4. Restart your dev server after updating env vars.
5. Run `supabase/setup_all.sql` in Supabase SQL editor.
6. Validate integration by running `npm run verify:supabase` (or visiting `/api/health/supabase`).

## Notes

- Without `SUPABASE_SERVICE_ROLE_KEY`, deleting account performs a profile soft-delete and signs the user out.
- Full auth user removal requires service role permissions and is only executed server-side.
