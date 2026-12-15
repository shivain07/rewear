# ReWear

**Discover pre-loved fashion. Connect with sellers. Arrange purchase or rent on your terms.**

ReWear is a clothing marketplace that helps buyers and sellers find each other, send purchase or rent requests, and chat in one place. The platform focuses on **discovery and connection**—not checkout or fulfilment. Payments, shipping, and handoff happen directly between users.

| | |
|---|---|
| **Status** | Active MVP development |
| **Stack** | Next.js · Express · PostgreSQL · Turborepo |
| **Site** | [letsrewear.shop](https://letsrewear.shop) |

---

## Table of contents

- [What ReWear is](#what-rewear-is)
- [What's built today](#whats-built-today)
- [What's intentionally out of scope (MVP)](#whats-intentionally-out-of-scope-mvp)
- [Architecture](#architecture)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Roadmap](#roadmap)
- [Project docs](#project-docs)

---

## What ReWear is

### For buyers

- Browse and search listings (sale or rent) with filters and infinite scroll
- View product details, save favourites, and message sellers
- Start a conversation with an initial message via a **purchase** or **rent** request
- Track request status and chat in the inbox

### For sellers

- Manage a shop profile and listings (photos via ImageKit)
- Receive buyer requests, accept or decline, and message buyers
- Update stock and archive listings

### How a deal works

1. Buyer finds a listing and sends a request (creates a conversation).
2. Seller accepts or declines.
3. Both parties chat and **arrange payment and exchange outside ReWear**.

---

## What's built today

Features below are implemented in this repository. See [`progress.md`](./progress.md) for the living checklist.

### Authentication and account

- Email/password registration with verification (Resend)
- Google sign-in (optional, when configured)
- JWT access tokens, HTTP-only refresh cookies, session restore, logout
- Public **Privacy Policy** and **Terms of Service** pages

### Marketplace (buyer)

- Public landing page (`/`) and signed-in home (`/home`)
- Product search (`/search`) with URL-driven filters and cursor pagination
- Product detail (`/product/[id]`) with image gallery
- Favourites (`/favourites`)
- Requests from the product page open the messaging thread

### Seller workspace

- Seller dashboard (`/sell`): received requests, accept/decline
- Create, edit, stock, and archive listings; ImageKit image upload flow

### Messaging

- Inbox (`/messages`) with unread counts and polling
- Thread view with message history, send, and read receipts

### Progressive Web App

- Install prompts and service worker registration (production)

### Backend

- Express API with modular routes (auth, products, requests, conversations, favourites)
- PostgreSQL + Drizzle ORM with migrations under `apps/api/drizzle`
- Shared API contracts in `@rewear/shared` (Zod + TypeScript)

---

## What's intentionally out of scope (MVP)

ReWear does **not** include:

- Payment gateways or in-app checkout
- Orders, fulfilment, or automatic stock deduction on purchase
- Shipping or rental lifecycle automation

Those flows are outside the current MVP unless added explicitly later.

---

## Architecture

```text
rewearmvp/
├── apps/
│   ├── api/          # Express + TypeScript REST API (port 4000)
│   └── web/          # Next.js App Router UI (port 3000)
├── packages/
│   ├── shared/       # @rewear/shared — shared Zod schemas and types
│   ├── ui/           # Shared UI primitives
│   ├── eslint-config/
│   └── typescript-config/
├── docker-compose.yml
├── turbo.json
├── knowledge.md      # Product and engineering conventions
└── progress.md       # Milestones and completion status
```

**Frontend (**`apps/web`**):** Next.js App Router, Tailwind CSS, shadcn/ui, TanStack Query, Zustand (auth), Axios, React Hook Form + Zod.

**Backend (**`apps/api`**):** Express, Drizzle ORM, JWT auth, ImageKit, PostgreSQL.

Monorepo orchestration uses [Turborepo](https://turbo.build/) and [pnpm](https://pnpm.io/) workspaces.

---

## Getting started

### Prerequisites

- **Node.js** ≥ 24 (see root `package.json`)
- **pnpm** 11.x (`packageManager` in root `package.json`)
- **Docker** (recommended for local PostgreSQL)

### 1. Clone and install

```bash
git clone https://github.com/shivain07/rewear
cd rewearmvp
pnpm install
```

### 2. Start PostgreSQL

```bash
docker compose up -d
```

Default database (from `docker-compose.yml`):

| Setting | Value |
|---------|--------|
| User | `rewear` |
| Password | `rewear_dev_password` |
| Database | `rewear` |
| Port | `5432` |

Example `DATABASE_URL`:

```text
postgresql://rewear:rewear_dev_password@localhost:5432/rewear
```

### 3. Configure environment

Create `apps/api/.env` and `apps/web/.env.local` (gitignored). See [Environment variables](#environment-variables).

### 4. Run database migrations

From `apps/api` with `DATABASE_URL` set:

```bash
cd apps/api
pnpm exec drizzle-kit migrate
```

Optional seed data:

```bash
pnpm seed
```

### 5. Run development servers

From the repository root:

```bash
pnpm dev
```

| App | URL |
|-----|-----|
| Web | http://localhost:3000 |
| API | http://localhost:4000 |

Run a single app:

```bash
pnpm exec turbo dev --filter=@rewear/web
pnpm exec turbo dev --filter=@rewear/api
```

### Other scripts

```bash
pnpm build      # Build all apps and packages
pnpm lint       # Lint
pnpm typecheck  # Typecheck (where configured)
pnpm format     # Prettier
```

---

## Environment variables

### API (`apps/api/.env`)

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_ACCESS_SECRET` | Signing secret for access tokens |
| `JWT_ACCESS_TTL` | Access token lifetime (default `15m`) |
| `REFRESH_TOKEN_TTL_DAYS` | Refresh cookie lifetime (default `7`) |
| `WEB_ORIGIN` | Allowed CORS origin (default `http://localhost:3000`) |
| `PORT` | API port (default `4000`) |
| `IMAGEKIT_PUBLIC_KEY` / `IMAGEKIT_PRIVATE_KEY` | Listing image uploads |
| `RESEND_API_KEY` / `EMAIL_FROM` | Verification emails |
| `GOOGLE_CLIENT_ID` | Google ID token verification |
| `VERIFY_EMAIL_MAX_PER_HOUR` | Verification send rate limit (default `3`) |
| `EMAIL_VERIFY_TTL_HOURS` | Verification link TTL (default `24`) |

### Web (`apps/web/.env.local`)

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_API_URL` | API base URL (default `http://localhost:4000`) |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Enables **Continue with Google** |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata and legal copy |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Legal and footer contact |
| `NEXT_PUBLIC_LEGAL_ENTITY_NAME` | Legal entity name in policies |

Never commit secrets. Do not put private keys in `NEXT_PUBLIC_*` variables.

---

## Roadmap

Near-term goals from project planning:

| Area | Planned work |
|------|----------------|
| **Buyer requests** | Polish sent-requests UX on `/requests` |
| **Auth and routing** | Consolidate protected-route handling |
| **Realtime** | Socket.IO for messages and notifications (HTTP polling today) |
| **UX** | Smarter polling when the tab is hidden; optimistic updates where safe |
| **Accounts** | One user acting as both buyer and seller without role lock-in |
| **DX** | Committed `.env.example` templates for API and web |
| **Quality** | Documented end-to-end buyer → seller → chat verification |

Longer term (only when explicitly scoped): payments, orders, and shipping—not part of the current MVP.

---

## Project docs

- [`knowledge.md`](./knowledge.md) — product rules, stack, and API conventions
- [`progress.md`](./progress.md) — milestone checklists and what to build next

---

## License

No license file is in this repository yet.

---

Built for circular fashion — reduce waste, extend garment life.