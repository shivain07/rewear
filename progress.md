# ReWear — Development Progress

Last updated: 15 December 2026 (seller workspace layout)

## 1. Current Project Status

ReWear is under active development.

The project is being built as a full-stack application using a Turborepo monorepo.

Current development priority: **Complete the basic buyer–seller connection and messaging experience before introducing real-time communication.**

The backend and frontend are being developed incrementally.

---

## 2. Confirmed Architecture

### Monorepo

- Turborepo
- pnpm workspaces

### Applications

| Application | Technology           |
| ----------- | -------------------- |
| `apps/api`  | Express + TypeScript |
| `apps/web`  | Next.js + TypeScript |

### Shared package

- `@rewear/shared`
- Shared Zod validation schemas.
- Shared TypeScript types.
- Used by both frontend and backend.
- Intended to be the source of truth for shared API contracts.

### Backend stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Drizzle ORM
- Zod
- JWT authentication
- ImageKit

### Frontend stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Axios
- Zustand
- TanStack Query
- React Hook Form
- Zod
- Lucide React

---

## 3. Product Requirements

ReWear connects clothing buyers and sellers.

### Buyer functionality

- Browse clothing listings.
- View product details.
- Request to purchase or rent an item.
- Send an initial message with the request.
- View sent requests.
- Communicate with sellers.
- Track request status.

### Seller functionality

- Create and manage clothing listings.
- Receive buyer requests.
- Accept or decline requests.
- Communicate with buyers.
- View received requests.

### Messaging

- Every request creates a conversation.
- Both buyer and seller can access the conversation.
- Both can send and receive text messages.
- Messages have read status.
- Inbox displays the latest message and unread count.

### Explicitly excluded from MVP

- Payment gateway.
- Checkout.
- Orders and fulfilment.
- Automatic stock deduction.
- Shipping management.
- Automated rental management.

Actual purchase/rental arrangements happen independently between users.

---

## 4. Backend Development Progress

The following items have been discussed as part of the backend implementation. Verify their actual implementation in the repository before treating them as complete.

### Initial foundation

- [ ] Turborepo and pnpm workspace configuration verified.
- [ ] PostgreSQL Docker Compose setup verified.
- [ ] Drizzle ORM configuration verified.
- [ ] Database migrations verified.
- [ ] Express health endpoint verified.
- [ ] Products API verified.

### Product functionality

- [ ] Product schema.
- [ ] Seller profile functionality.
- [ ] Product creation and management.
- [ ] Product image management using ImageKit.
- [ ] Product browsing and filtering.
- [ ] Cursor-based product pagination.

### Buyer–seller requests

Proposed API endpoints:

| Method | Endpoint                    | Purpose               |
| ------ | --------------------------- | --------------------- |
| POST   | `/api/requests`             | Create buyer request  |
| GET    | `/api/requests/received`    | Get received requests |
| GET    | `/api/requests/sent`        | Get sent requests     |
| PATCH  | `/api/requests/:id/accept`  | Accept request        |
| PATCH  | `/api/requests/:id/decline` | Decline request       |
| PATCH  | `/api/requests/:id/cancel`  | Cancel request        |

Expected request statuses:

- `pending`
- `accepted`
- `declined`
- `cancelled`
- `closed`

### Conversation functionality

Proposed API endpoints:

| Method | Endpoint                          | Purpose               |
| ------ | --------------------------------- | --------------------- |
| GET    | `/api/conversations`              | Get inbox             |
| GET    | `/api/conversations/:id/messages` | Get message history   |
| POST   | `/api/conversations/:id/messages` | Send message          |
| PATCH  | `/api/conversations/:id/read`     | Mark messages as read |

Expected functionality:

- Conversation creation when a buyer request is created.
- Initial message creation within the request transaction.
- Participant authorization.
- Message history with cursor pagination.
- Sending messages.
- Read receipts using `readAt`.
- Inbox with last message and unread count.
- Notifications for new messages.

### Backend conventions

All Express controllers must follow this pattern:

```ts
export const someController: RequestHandler = async (
    req,
    res,
    next,
) => {
    try {
        // Controller logic
    } catch (error) {
        next(error);
    }
};
```

Backend API testing must use Postman, not curl.

---

## 5. Frontend Development Progress

### Confirmed decisions

- [x] Next.js + TypeScript selected.
- [x] Tailwind CSS selected.
- [x] shadcn/ui selected.
- [x] Axios selected.
- [x] Zustand selected.
- [x] TanStack Query selected.
- [x] React Hook Form selected.
- [x] Shared contracts moved to `@rewear/shared`.

### Frontend architecture decisions

**Zustand**

- Authentication state.
- Current user.
- Access token in memory.
- Small client-side UI state.

**TanStack Query**

- Products.
- Requests.
- Conversations.
- Messages.
- Notifications.
- Server data caching and polling.

**Axios**

- Centralized HTTP client.
- Bearer token injection.
- Credentialed requests where required.
- Response interceptors for token refresh once backend contracts are confirmed.

**React Hook Form + Zod**

- Form management.
- Shared validation schemas from `@rewear/shared`.

### Proposed frontend structure

```text
apps/web/src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── (main)/
│   │   ├── products/
│   │   ├── dashboard/
│   │   ├── requests/
│   │   ├── inbox/
│   │   └── profile/
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── ui/
│   ├── layout/
│   └── shared/
│
├── features/
│   ├── auth/
│   ├── products/
│   ├── requests/
│   └── conversations/
│
├── lib/
│   ├── api/
│   └── query/
│
├── stores/
└── types/
```

This is a target structure, not confirmation that all directories or files exist.

### Proposed frontend infrastructure

The following implementation has been discussed but needs repository verification:

- [x] Axios instance.
- [x] Request interceptor for access token.
- [x] Zustand authentication store.
- [x] TanStack Query client.
- [x] Query provider.
- [x] Root providers integration.
- [x] Shared API response types.
- [ ] Environment variable configuration. `NEXT_PUBLIC_API_URL` is read by the Axios client and falls back to `http://localhost:4000`. No committed env file yet (`.env*` is gitignored).

---

## 6. Current Development Milestone

### Frontend Milestone 1 — Authentication

**Status: Login, registration, email verification, Google sign-in, session restoration, and logout are in place. Protected routes are still pending.**

Protected routes stay open until private pages exist. Product browsing does not need a session.

Before writing authentication code, inspect:

1. `@rewear/shared` package structure and exports.
2. Login Zod schema.
3. Registration Zod schema.
4. Backend authentication routes.
5. Login controller and response structure.
6. Registration controller and response structure.
7. Refresh token endpoint and cookie behavior.
8. Logout endpoint.
9. Current-user endpoint, if implemented.
10. Existing frontend files.

Then implement:

- [x] Shared contract imports.
- [x] Login API function.
- [x] Registration API function.
- [x] Login form. Route `/login`. Uses `loginSchema`, `useLogin`, and `setAuth`. API paths live in `apps/web/lib/api/endpoints.ts`.
- [x] Registration form. Route `/register`. Uses `registerSchema` and `useRegister`.
- [x] TanStack Query authentication mutations. Login and Google sign-in call `setAuth` through `useEstablishSession`. Registration does not start a session.
- [x] Email verification. `POST /api/auth/register` stores an unverified user and emails a link through Resend (`RESEND_API_KEY`, `EMAIL_FROM`, link host `WEB_ORIGIN`). The link opens `/verify-email`, which calls `GET /api/auth/verify-email`. Success sends the user to `/login`. Unverified logins return 403 `EMAIL_NOT_VERIFIED`. Disposable domains are rejected with mailchecker. Existing users are backfilled as already verified. Verification sends are capped at 3 per account per hour (`VERIFY_EMAIL_MAX_PER_HOUR`, default 3) plus a 60s cooldown between sends; extra register/resend attempts get the same success response without sending mail.
- [x] Google sign-in. `POST /api/auth/google` verifies a Google ID token (`GOOGLE_CLIENT_ID`). The web app shows **Continue with Google** when `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is set. A matching email links onto the existing account. Google-only accounts have no password.
- [x] Public **Privacy Policy** (`/privacy`) and **Terms of Service** (`/terms`). Footer and auth screens link to both; login/register show an acceptance notice. Legal copy defaults live in `apps/web/lib/legal/site.ts` (override with `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LEGAL_ENTITY_NAME`).
- [x] Zustand authentication integration.
- [x] Access token refresh.
- [x] Session restoration. On load, `useRestoreSession` calls `POST /api/auth/refresh` once. The store starts as `sessionStatus: "pending"` so the header does not flash logged-out. Success calls `setAuth`. A failed refresh only calls `clearAuth` while the status is still `pending`, so a login that finishes during that request is kept. The header shows the user name when authenticated.
- [x] Logout. Header **Log out** uses `useLogout`, which calls `POST /api/auth/logout` and then `clearAuth` plus `queryClient.clear()`. The in-memory session stays if that request fails, so a reload cannot sign the user back in from a cookie the server still accepts.
- [ ] Protected routes.

Do not invent authentication endpoint names or response formats.

---

## 7. Planned Frontend Milestones

After authentication, continue in this order.

### Milestone 2 — Product browsing

- [x] Product listing page. Search (`/search`) loads `GET /api/products` with TanStack Query infinite pagination. The response is `{ success, data: Product[], pagination: { limit, hasMore, nextCursor } }`.
- [x] Public landing page at `/` with a hero, how-it-works, and buyer/seller sections. Login and registration still land on `/home`.
- [x] Signed-in home at `/home`. Shows the account email, role, and join date, plus the first page of newest listings (`limit` 6). Anonymous visits redirect to `/login` after session restore.
- [x] Product cards. Show image, title, price, size, condition, and a sale/rent badge. Photos sit in a fixed 4:5 frame with the whole item visible. Hover lifts the photo slightly. Listings with more than one image show previous/next arrows on hover. Location is not on the product list payload, so cards do not show it.
- [x] Search page layout. Wider page, four columns from 1280px, three from 768px, two on phones. Desktop filters sit in a sidebar. Smaller screens use a Filter button and bottom sheet. The same URL filters still apply.
- [x] Product detail page. `/product/[id]` loads `GET /api/products/:id`. Cards on `/search` and `/home` link there. The gallery uses `detailUrl` and can switch photos.
- [x] Start a conversation. The button posts `POST /api/requests` with the listing's matching type (`purchase` for sale, `rent` for rent) and the buyer's message. That request creates the conversation. Success opens `/messages/[conversationId]`.
- [x] Product filters and search. Search, category, size, condition, listing type, min/max price, and sort are applied through the URL and `browseProductsSchema`.
- [x] Loading, empty and error states.
- [x] Favourites. `product_favourites` table; `GET /api/favourites`, `GET /api/favourites/ids`, `PUT /api/favourites/:productId`, `DELETE /api/favourites/:productId`. Hearts on cards and product detail; saved listings on `/favourites` (requires sign-in).

### Milestone 3 — Buyer requests

- [x] Purchase/rent request form. It lives on the product page as **Start a conversation**.
- [x] Initial message.
- [x] Request submission. `POST /api/requests`. A duplicate active request returns 409.
- [ ] Buyer sent requests page.
- [x] Request status display. Status is shown in the inbox and on the conversation.

### Milestone 4 — Seller dashboard

- [x] Received requests. Shown on `/sell` from `GET /api/requests/received`.
- [x] Request details. Title, price, type, and status. Open conversation when the inbox row is loaded.
- [x] Accept/decline actions. `PATCH /api/requests/:id/accept` and `PATCH /api/requests/:id/decline`.
- [x] Seller product management. Shop profile, create listing (`POST /api/products`), edit listing (`PATCH /api/products/:id`), stock (`PATCH /api/sellers/me/products/:id/stock`), archive (`DELETE /api/products/:id`), and ImageKit photos (upload-auth, attach, delete).
- [x] Seller workspace layout. `/sell` is the overview. Listings, buyer requests, and shop profile are `/sell/listings`, `/sell/requests`, and `/sell/profile`. New listings are created at `/sell/new`. Same APIs and mutations as before. Browser pass of those flows is still a manual check.
- [x] Request status updates.

### Milestone 5 — Inbox and messaging

- [x] Conversation list. `GET /api/conversations`, polled every 10 seconds.
- [x] Conversation details. `/messages/[id]`.
- [x] Chat interface.
- [x] Send messages. `POST /api/conversations/:id/messages`.
- [x] Message history pagination. Earlier messages use the `before` cursor.
- [x] Read status. Opening a thread calls `PATCH /api/conversations/:id/read`.
- [x] Unread counts. Shown on each inbox row.

### Milestone 6 — Polling and UX polish

Initial polling configuration:

| Screen              | Suggested interval |
| ------------------- | ------------------ |
| Inbox               | 10 seconds         |
| Active conversation | 3–5 seconds        |
| Requests            | 10–15 seconds      |

Also:

- Refresh after sending messages.
- Refresh after request status changes.
- Pause unnecessary polling when the browser tab is hidden.
- Add optimistic updates only where appropriate.
- Handle loading and error states.

### Milestone 7 — End-to-end verification

Test the complete flow:

1. Buyer registers/logs in.
2. Buyer browses products.
3. Buyer requests to purchase/rent.
4. Seller receives the request.
5. Seller accepts or declines.
6. Buyer and seller open the conversation.
7. Both exchange messages.
8. Inbox updates.
9. Unread counts and read status work.

---

## 8. Real-Time Messaging — Deferred

Socket.IO is intentionally postponed.

For the initial MVP:

- Use HTTP APIs.
- Use TanStack Query polling.
- Keep API contracts suitable for later real-time integration.

After the complete basic flow works, introduce:

- Socket.IO server.
- Socket authentication.
- Conversation room authorization.
- Real-time message delivery.
- Real-time notifications.
- Online presence if needed.

Do not implement Redis/BullMQ or microservices prematurely.

---

## 9. Image Upload Strategy

ImageKit is the selected initial image storage provider.

Planned flow:

1. Frontend requests signed upload authentication from backend.
2. Backend generates authentication parameters.
3. Frontend uploads directly to ImageKit.
4. Backend validates upload metadata.
5. Database stores image URL and ImageKit file ID.

Private keys must remain backend-only.

---

## 10. Important Engineering Decisions

- Shared Zod schemas and types belong in `@rewear/shared`.
- Do not duplicate shared contracts.
- Do not expose Drizzle table definitions to the frontend.
- Use integer rupees for prices.
- Use Postman for backend API testing.
- Use transactions for related database writes.
- Enforce participant ownership in conversation services.
- `authenticate` checks identity, not account role.
- `requireRole` checks general account role.
- Resource-level ownership checks are still required.
- Do not rely on frontend authorization for security.
- One account should eventually support both buyer and seller capabilities.

---

## 11. How to Update This File

Whenever a feature or milestone is completed:

1. Update its checklist.
2. Add important architectural decisions.
3. Record API endpoint changes.
4. Record known issues or incomplete work.
5. Update the current milestone and immediate next task.
6. Keep unverified tasks unchecked.

Do not mark a task complete merely because code was generated. Verify it in the actual repository and run relevant checks.

---

## 12. Immediate Instruction for the AI Agent

Read `knowledge.md` and this `progress.md` before continuing.

We are currently at:

**Frontend Milestone 2 — Product browsing.**

`/` is the public landing page. Signed-in users land on `/home`, which previews recent products. Full browsing and filters live on `/search`. Filters stay in the query string. Further pages use the cursor in `pagination.nextCursor`.

Visual styling is driven by the `:root` theme in `apps/web/app/globals.css`. Control height, type, radius, and page widths live there. Buttons and inputs use the shared `control` size, so a new theme is a change to that block.

Next step: buyer sent requests page polish, if anything remains beyond `/requests`. Product detail, favourites, the conversation CTA, inbox, and the seller workspace are in place, including listing photos (post-create on `/sell/new` and per-listing manage on `/sell/listings`). `/sell` is the overview; listings, requests, and shop profile are separate routes under `/sell`. Protected pages (`/home`, `/favourites`, `/messages`, `/profile`, `/sell`) redirect anonymous visitors to `/login` after session restore.

The marketplace shell lives under `app/(marketplace)`. Login and registration use `app/(auth)` and do not show the marketplace header or bottom navigation. Access tokens stay in the Zustand auth store. Refresh uses `POST /api/auth/refresh` with the HTTP-only cookie, through an Axios client that has no interceptors, so a failed refresh cannot retry itself. Category links filter with the exact strings `Clothes` and `Shoes`.

Work incrementally, one logical feature at a time.
