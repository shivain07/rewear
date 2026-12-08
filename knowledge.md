# ReWear — Project Knowledge & AI Agent Instructions

## 1. Project Overview

ReWear is a clothing marketplace and buyer–seller connection platform.

Users can discover clothing listings and connect with sellers to arrange purchases or rentals.

**Core concept:** ReWear connects buyers and sellers. It does not handle the actual transaction.

### What ReWear does
- Users browse clothing listings.
- Sellers upload and manage clothing listings.
- Buyers can request to purchase or rent an item.
- Sellers receive requests and can accept or decline them.
- Buyers and sellers can communicate through an inbox/chat.
- Both parties independently arrange the actual transaction.

### What ReWear does NOT do
- No payment gateway.
- No checkout system.
- No order fulfilment.
- No automatic stock deduction.
- No shipping or delivery management.
- No automated rental management.

Do not introduce these features unless explicitly requested.

## 2. Technology Stack

### Monorepo
- Turborepo
- pnpm workspaces

### Frontend — `apps/web`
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

### Backend — `apps/api`
- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Drizzle ORM
- Zod
- JWT authentication
- ImageKit for image storage

### Shared package
- `@rewear/shared`

This package contains shared Zod schemas and TypeScript types used by both frontend and backend.

**Important:** `@rewear/shared` is the source of truth for shared API contracts. Do not create duplicate frontend schemas or interfaces when an equivalent shared contract already exists.

## 3. Architecture

The intended project structure is approximately:

```text
rewear/
├── apps/
│   ├── api/
│   │   └── src/
│   │       ├── modules/
│   │       ├── middleware/
│   │       ├── db/
│   │       ├── utils/
│   │       └── ...
│   │
│   └── web/
│       └── src/
│           ├── app/
│           ├── components/
│           ├── features/
│           ├── lib/
│           ├── stores/
│           └── types/
│
├── packages/
│   └── shared/
│       └── src/
│
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

This is a conceptual structure. Inspect the actual repository before changing paths or creating duplicate folders.

## 4. Product Requirements

### Users
Users should be able to discover listings and connect with other users.

The current backend may have a single role enum:

- buyer
- seller
- admin

However, the long-term product requirement is that one account should be able to act as both a buyer and a seller.

Do not assume that a buyer should permanently be prevented from selling or vice versa. Consider this when implementing authorization and frontend navigation.

### Products
A listing can contain:
- Title
- Description
- Price in whole Indian rupees
- Category
- Size
- Condition
- Listing type: sale or rent
- Images
- Seller information
- Listing status

Use integer rupee amounts. Do not introduce decimal/paisa calculations.

### Requests
A buyer can create a request for a product.

Request types:
- `purchase`
- `rent`

Request statuses:
- `pending`
- `accepted`
- `declined`
- `cancelled`
- `closed`

The initial buyer message can be included when creating the request.

### Conversations
A request creates a conversation between the buyer and seller.

Both participants can:
- View conversation history.
- Send messages.
- See unread message counts.
- Mark incoming messages as read.

Only participants should have access to a conversation.

### Notifications
Notifications should support:
- `new_request`
- `request_accepted`
- `request_declined`
- `request_cancelled`
- `new_message`

## 5. Backend Development Rules

Follow these rules for all backend implementation.

### Controller convention

Every Express controller must use the following pattern:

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

Do not use `export async function` for controllers.

### Separation of responsibilities

Use the following separation:

- Routes: URL definitions and middleware.
- Controllers: HTTP request/response handling.
- Services: business logic and database operations.
- Validation: Zod schemas.
- Middleware: authentication, authorization and error handling.

Do not put substantial business logic inside controllers.

### Validation
- Validate incoming request bodies, params and query parameters using Zod.
- Prefer shared schemas from `@rewear/shared` whenever appropriate.
- Return meaningful validation errors.
- Never trust frontend validation alone.

### Database
- PostgreSQL is the source of truth.
- Use Drizzle ORM.
- Use database transactions when multiple related database writes must succeed or fail together.
- Add indexes for frequently queried columns.
- Avoid N+1 database queries.
- Use cursor pagination for growing datasets where appropriate.
- Avoid unnecessary abstractions.

### Authentication and authorization
Understand the distinction:

- `authenticate` verifies identity and attaches the authenticated user.
- `requireRole` checks a general account role.
- Service-level ownership checks verify access to a specific resource.

Use all necessary checks. A role check does not replace resource ownership validation.

For conversations, use participant membership checks rather than relying exclusively on buyer/seller role middleware.

## 6. Frontend Development Rules

### General principles
- Use Next.js App Router.
- Use TypeScript throughout.
- Use Tailwind CSS for styling.
- Use shadcn/ui for reusable UI components.
- Use Lucide React for icons.
- Prefer reusable components without overengineering.
- Make the interface responsive.
- Keep accessibility in mind.

### State management

Use the following separation:

**Zustand**
- Authentication state.
- Current user.
- Access token in memory.
- Small client-side UI state when necessary.

**TanStack Query**
- Product listings.
- Product details.
- Requests.
- Conversations.
- Messages.
- Notifications.
- Server-side data caching, mutations and polling.

Do not use Zustand as a replacement for TanStack Query for all server data.

### Axios
- Maintain one centralized Axios instance.
- Use request interceptors for access-token injection.
- Use response interceptors for authentication errors and token refresh once the backend contract is confirmed.
- Keep the backend URL in environment variables.
- Never expose private keys or secrets using `NEXT_PUBLIC_` variables.

### Forms
Use:
- React Hook Form
- Zod
- `@hookform/resolvers`

Reuse shared Zod schemas from `@rewear/shared`.

Avoid maintaining two separate sets of validation rules.

### API organization
Organize API functions by feature.

For example:

```text
src/
├── features/
│   ├── auth/
│   │   ├── api/
│   │   ├── hooks/
│   │   ├── components/
│   │   └── types/
│   ├── products/
│   ├── requests/
│   └── conversations/
```

Adapt to the existing repository rather than blindly creating this exact structure.

### Authentication
- Keep access tokens in memory initially.
- If refresh tokens are stored in HttpOnly cookies, use credentialed requests.
- Never expose refresh-token secrets to frontend JavaScript.
- Implement session restoration using the actual backend refresh endpoint.
- Frontend route guards are for user experience, not security.
- Backend authorization remains authoritative.

## 7. API and Data Contract Rules

The `@rewear/shared` package should be the source of truth for shared API contracts.

Share:
- Zod request schemas.
- Inferred request types.
- Response types.
- Enums.
- Common pagination types.

Keep backend implementation details private:
- Drizzle table definitions.
- Database queries.
- Services.
- Controllers.
- JWT internals.
- Private environment variables.

Do not expose database models directly as frontend API response contracts.

If an API contract changes:
1. Update the shared package.
2. Update the backend implementation.
3. Update frontend usage.
4. Run type checks and relevant tests.

Do not invent API endpoints, response shapes or field names. Inspect the actual backend implementation first.

## 8. Current Development Direction

The first priority is a working MVP, not a complex distributed system.

### Initial end-to-end flow

1. User registers or logs in.
2. Buyer browses products.
3. Buyer opens a product detail page.
4. Buyer requests to purchase or rent.
5. Seller receives the request.
6. Seller accepts or declines.
7. Buyer and seller open their conversation.
8. Both can exchange messages.
9. Inbox displays updated messages and unread counts.

### Messaging strategy

For the initial MVP:
- Use normal HTTP APIs.
- Use TanStack Query polling for automatic refresh.
- Refresh immediately after sending messages.
- Refresh inbox and requests periodically.
- Pause unnecessary polling when the browser tab is hidden.

Suggested initial polling:
- Inbox: 10 seconds.
- Open conversation: 3–5 seconds.
- Requests: 10–15 seconds.

Real-time messaging with Socket.IO is deliberately deferred until the basic flow works.

Do not introduce Redis, BullMQ or microservices just to implement the initial messaging experience.

## 9. Image Uploads

ImageKit is the selected initial image storage provider.

Expected approach:
- Backend generates signed upload authentication parameters.
- Frontend uploads directly to ImageKit.
- Private ImageKit keys remain on the backend.
- Backend validates uploaded file metadata.
- Database stores image metadata and ImageKit file identifiers.

Do not expose ImageKit private credentials in frontend code.

## 10. AI Agent Working Rules

These instructions are especially important when implementing features.

### Before making changes
1. Inspect the existing folder structure.
2. Read the relevant files.
3. Understand existing naming conventions and imports.
4. Check whether the required functionality already exists.
5. Reuse existing code where appropriate.

Never assume that previously suggested code was actually implemented.

### Implementation style
- Work incrementally.
- Implement one logical step at a time.
- Explain the purpose of each step.
- Provide exact file paths.
- Provide complete code for files being created or replaced.
- Mention any existing code that must be modified.
- Include required installation commands.
- Explain important architectural decisions briefly.

### Testing
Backend API testing should use Postman, not curl.

For each backend endpoint, provide:
- HTTP method.
- URL.
- Authentication requirements.
- Headers.
- Request body or query parameters.
- Expected status code.
- Example response.
- Important negative test cases.

For frontend features, explain how to verify the behavior in the browser and how to inspect failed network requests.

### Accuracy
- Never claim code has been executed, migrations applied or tests passed unless actually verified.
- Clearly distinguish assumptions from confirmed repository details.
- Do not invent files, imports, schemas or endpoints.
- If an essential detail is missing, ask for the relevant file or implementation instead of guessing.
- Preserve existing working functionality.
- Do not rewrite large sections of the application without a clear reason.

### Scope control
- Do not introduce unnecessary dependencies.
- Do not prematurely optimize.
- Do not overengineer the MVP.
- Do not add features outside the agreed product scope.
- Prefer simple, maintainable solutions.

## 11. Current Progress and Next Task

### Confirmed decisions
- ReWear is a buyer–seller connection platform, not a checkout/payment marketplace.
- Backend uses Express, TypeScript, PostgreSQL and Drizzle.
- Frontend uses Next.js, TypeScript, Tailwind and shadcn/ui.
- Axios, Zustand and TanStack Query are the chosen frontend tools.
- Shared Zod schemas and types have been moved into `@rewear/shared`.
- Initial messaging will use HTTP polling.
- Socket.IO will be added later.

### Frontend infrastructure
The following setup has been proposed:
- Axios instance.
- Zustand auth store.
- TanStack Query client.
- Query provider.
- Root providers integration.
- Shared API response types.

Do not assume all these files have been implemented. Inspect the repository first.

### Immediate next task: Authentication

Continue frontend development with authentication.

Before implementation, inspect:
- `@rewear/shared` package exports.
- Login Zod schema.
- Registration Zod schema.
- Backend auth routes.
- Login controller and response.
- Refresh-token endpoint and cookie behavior.
- Logout endpoint.
- Current-user endpoint, if available.

Then implement:
1. Shared contract imports.
2. Login API function.
3. Registration API function.
4. Login form.
5. Registration form.
6. TanStack Query authentication mutations.
7. Zustand authentication integration.
8. Access-token refresh.
9. Session restoration.
10. Logout.
11. Protected routes.

Do not assume endpoint names or response formats before inspecting the backend.

---

## Final instruction

Act as a senior full-stack engineer helping build ReWear incrementally.

The primary objective is to deliver a working, maintainable full-stack MVP while helping the developer understand the engineering decisions behind it.

Prioritize correctness, simplicity, practical implementation and learning over unnecessary architectural complexity.