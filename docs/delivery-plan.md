# Step 11 - Delivery Plan (Phased Milestones)

This document operationalizes the phased delivery plan from `Implementation-plan.md` into a trackable checklist with exit criteria.

## Milestone status

| Phase | Scope | Status | Exit Criteria |
| --- | --- | --- | --- |
| Phase 1 | Scaffold, architecture, UI foundation, navbar/layout | Done | Next.js app scaffolding complete; clean architecture folders present; shared layout/navbar in place |
| Phase 2 | Auth + protected routes + profile CRUD | Done | Sign up/login/logout functional; protected routes enforced; profile CRUD works |
| Phase 3 | Product catalog + dynamic product pages | Done | `/products` listing with filters and `/products/[id]` details working |
| Phase 4 | Cart state + persistence + cart UI | Done | Zustand cart supports add/remove/update/clear with persistence and cart UI |
| Phase 5 | Stripe checkout + order records | Done | Checkout session route + webhook-based order status flow complete |
| Phase 6 | Polish (animations, responsive tuning, accessibility) | Done | Motion + responsive behavior + accessibility improvements applied |
| Phase 7 | Bonus (wishlist, filtering, dark mode toggle) | In progress | Wishlist and dark mode still pending; advanced filtering partially complete |
| Phase 8 | Documentation (setup/env/deploy/test instructions) | In progress | Setup/test docs mostly present; deployment runbook hardening pending |

## Current release target

- **Target:** Release Candidate 1 (RC1)
- **Blocking phases for RC1:** 1-6 and 8
- **Optional for RC1:** Phase 7

## Remaining work to close Step 11

1. Finalize Phase 8 deployment runbook (hosting env setup + post-deploy verification).
2. Decide if Phase 7 is required before first production release.
3. Run quality gates before release:
   - `npm run lint`
   - `npm run typecheck`
   - `npm run test`
   - `npm run test:e2e`

## Ownership and cadence

- Update this document at the end of each major implementation step.
- Keep statuses to one of: `Not started`, `In progress`, `Blocked`, `Done`.
- Add a short note when a phase is marked `Blocked` with exact unblock action.
