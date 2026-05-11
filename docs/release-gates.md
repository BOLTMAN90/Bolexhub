# Release Gates

Use this checklist before tagging or deploying.

## Build and quality gates

- [ ] `npm run lint` passes
- [ ] `npm run typecheck` passes
- [ ] `npm run test` passes
- [ ] `npm run test:e2e` passes
- [ ] `npm run build` passes

## Product gates

- [ ] Anonymous browse flow works (`/`, `/products`, `/products/[id]`)
- [ ] Cart flow works (add/update/remove/clear)
- [ ] Auth flow works (signup/login/logout)
- [ ] Protected routes redirect correctly (`/dashboard`, `/profile`, `/checkout`)
- [ ] Stripe checkout test flow succeeds (success/cancel + webhook status update)

## Operations gates

- [ ] `.env` values configured in target environment
- [ ] Supabase schema + RLS applied
- [ ] Stripe webhook endpoint configured and verified
- [ ] Smoke-check `GET /api/health/supabase`
- [ ] Lighthouse performance report generated and reviewed
