Project Name
Website/app name: bolexhub

1) Project Foundation & Architecture
Stack choices

Next.js (App Router) + TypeScript
Tailwind CSS for UI
Supabase (recommended) for auth + DB (or Firebase alternative)
Stripe in test mode for checkout/payment flow
Zustand for cart/wishlist state (lightweight, scalable)
Architecture style

Use a feature-first + clean architecture hybrid:
domain (types/interfaces, business rules)
application (use-cases/services)
infrastructure (Supabase, Stripe, API adapters)
presentation (Next.js pages/components/hooks)
Keep business logic out of UI components.
Route handlers act as thin orchestration layers.
Target folder structure

src/app (App Router pages, layouts, route handlers)
src/features (auth, products, cart, checkout, profile, wishlist)
src/components (shared UI primitives)
src/lib (clients: Supabase/Stripe; utils; constants)
src/domain (entities, value objects, contracts)
src/application (use cases, service coordination)
src/infrastructure (repositories, external providers)
src/store (Zustand stores)
src/types (global types, DTOs)
src/styles (global styles/tokens)
2) Product & UX Scope Definition
Audience segmentation
Categories: Kids, Teen, Youth, Adult.
Product taxonomy must support current and future growth (e.g., subcategories, sizes, inventory).
Brand direction
Minimal, fashion-forward styling (Zara/Nike-like).
Neutral palette, large imagery, confident typography, clear CTAs.
Core flows to design first
Browse -> View product -> Add to cart -> Checkout -> Order confirmation
Auth -> Dashboard -> Profile CRUD
Guest cart persistence + login continuity
3) Data Modeling (Supabase-first Plan)
Tables (initial)
profiles: id (uuid, auth user id), name, email, avatar_url, address, timestamps
products: id, name, description, price, category, image_url, featured, active
cart_items (optional backend cart): id, user_id, product_id, quantity
orders: id, user_id, status, total_amount, stripe_session_id, timestamps
order_items: id, order_id, product_id, quantity, unit_price
wishlist_items (bonus): id, user_id, product_id
Security
Row-Level Security (RLS) policies:
user can only read/write own profile/cart/orders/wishlist
products readable publicly if active = true
Indexes
category/filter fields, featured flag, user foreign keys.
4) Auth & User System Plan
Auth features
Sign up, login, logout via Supabase Auth.
Session-aware SSR/CSR boundaries in App Router.
Profile CRUD
Create profile on first login/signup.
View/update profile fields (name, email, avatar, address).
Delete account flow (soft-delete preferred first; hard-delete with confirmations).
Route protection
Middleware + server-side checks for protected routes:
/dashboard
/profile
/checkout (if required by business)
Validation
Shared zod schemas for form + API validation.
5) Frontend Pages & Components Plan
Pages
/ (homepage: hero + featured carousel + category highlights)
/products (all products, filters)
/products/[id] (dynamic product details)
/cart
/checkout
/auth/login, /auth/signup
/dashboard, /profile
Shared components
Navbar (sticky: logo, category links, cart badge, user actions)
HeroSection (male + female model visual composition)
FeaturedCarousel (auto-scroll + controls + pause on hover)
ProductCard, ProductGrid, CategoryPills
CartDrawer or cart page sections
ProfileForm, AuthForms
Design system basics
Reusable button/input/card/badge/skeleton components.
Consistent spacing, typography, and interactive states.
6) Product System Plan
Catalog
Seed products for all 4 categories.
Enable featured-product toggle.
Listing
Category tabs/filter chips; optional price-range filter (bonus).
Dynamic details
Render image, name, description, price, category.
“Add to cart” action with feedback and quantity selector.
Performance
Use Next/Image for optimized image loading.
Static rendering/revalidation strategy where suitable.
7) Cart & State Management Plan
State strategy
Zustand store for cart and optional wishlist.
Local persistence with hydration-safe pattern.
Cart capabilities
Add/remove/update quantity.
Total items + subtotal calculations.
Prevent invalid quantity and duplicate state drift.
Persistence
MVP: localStorage for guests.
Logged-in sync (optional phase): merge guest cart into backend cart on login.
8) Stripe Checkout Plan
Checkout flow
Create Stripe Checkout Session from server route handler.
Pass cart line items and return redirect URL.
Order lifecycle
Pre-create pending order or create on webhook success.
Handle success/cancel routes.
Security
Secret keys only on server.
Validate cart server-side before session creation.
Mode
Test mode with test cards and mocked shipping where needed.
9) Animations, Responsiveness, Accessibility
Responsive strategy
Mobile-first Tailwind breakpoints.
Product grid: 1/2/3/4-column responsive behavior.
Animation
Framer Motion for subtle hero/carousel/card transitions.
Respect reduced-motion preference.
Accessibility
Semantic landmarks, keyboard nav, focus states.
Alt text for product/model imagery.
Form labels + ARIA for interactive controls.
10) Quality, Testing & Observability
Code quality
Strict TypeScript, ESLint, Prettier.
Reusable hooks and components; avoid prop drilling.
Testing
Unit tests for store utils and formatters.
Integration tests for auth/cart flows.
E2E smoke tests for purchase path (Playwright/Cypress).
Performance
Lighthouse checks.
Avoid unnecessary client components; use server components where possible.
11) Delivery Plan (Phased Milestones)
Phase 1: Scaffold, architecture, UI foundation, navbar/layout
Phase 2: Auth + protected routes + profile CRUD
Phase 3: Product catalog + dynamic product pages
Phase 4: Cart state + persistence + cart UI
Phase 5: Stripe checkout + order records
Phase 6: Polish (animations, responsive tuning, accessibility)
Phase 7 (Bonus): Wishlist, filtering, dark mode toggle
Phase 8: Documentation (setup/env/deploy/test instructions)
12) Environment Variables Plan
App
NEXT_PUBLIC_APP_URL
Supabase
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY (server only)
Stripe
STRIPE_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_WEBHOOK_SECRET
13) Setup & Deployment Plan
Setup docs will include
Prerequisites (Node, package manager)
Install dependencies
.env.local template and where to get keys
Supabase schema + RLS setup + seed script
Stripe webhook local setup and test cards
Dev/start/test/lint commands
Deployment
Vercel recommended for Next.js
Env vars configured in hosting dashboard
Verify webhook endpoint after deploy

14) Supabase Integration Checklist
Create Supabase project and retrieve credentials:
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY (server only)
Add credentials to .env.local and restart app.
Run SQL schema and RLS policies before testing auth/profile.
Validate connection using a health endpoint and auth flow smoke test.

