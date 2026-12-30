# Project Progress

Last audited: 2026-12-30

## Current state

- Phase 1 — Foundation: IMPLEMENTED
- Phase 2.1 — MongoDB/Mongoose database foundation: PARTIALLY IMPLEMENTED (schemas and cached connection utility are implemented; live connectivity is unverified without a configured MongoDB service)
- Phase 2.2 — Better Auth integration: PARTIALLY IMPLEMENTED (server configuration, Mongo adapter, email/password endpoints, session helpers, registration role restrictions, login/register UI, authenticated navigation, sign-out, and protected placeholder dashboards are implemented; live account-flow verification is blocked by the placeholder local auth secret)
- Phase 2.3 — Backend RBAC, ownership, and secure API authorization: PARTIALLY IMPLEMENTED (centralized authorization utilities, role matrix, ownership predicates, server-resolved parent/teacher/student checks, immutable Better Auth ID mapping for newly created users, and executable policy tests are implemented; no business API/server-action workflows exist yet, and existing-user backfill is blocked pending trusted pairing)
- Phase 3 — Public website/shared UI: PARTIALLY IMPLEMENTED (public shell and core pages)
- Phases 4–14: NOT IMPLEMENTED

## Verified in this session

- Repository audit completed.
- Requirements document read completely.
- Next.js app foundation and public routes added.
- Exact five-role contract and dashboard mapping added.
- Environment variable names documented without secret values.
- Architecture and MongoDB-vs-existing-implementation decision documented.
- TypeScript check passes.
- ESLint check passes.
- Production build passes.
- Custom error, unauthorized, access-denied, login, and register entry routes added with honest pending-state messaging.
- `.gitignore` added to keep dependencies, build output, and secrets out of source control.
- Mongoose dependency and lockfile added; unused Prisma dependency removed.
- Server-only cached connection utility added at `lib/db/connect.ts`.
- Initial Mongoose model set added at `lib/db/models.ts` with references, validation, timestamps, indexes, and duplicate prevention.
- Better Auth `1.7.32` and the official MongoDB adapter are configured.
- Server-only auth factory, native Mongo client cache, catch-all auth route, session retrieval, and role guards were added.
- Public registration defaults to Student and rejects Admin, Teacher, and Activity Coordinator role assignment.
- Functional login and registration forms added with Zod validation, loading/error/success states, and role-based redirects.
- Added server-guarded placeholder dashboards for all five roles, an authenticated public navbar, shared sign-out behavior, and the `/activity-coordinator/dashboard` route.
- Added server-only authorization utilities in `lib/authorization`, including consistent 401/403 conversion, exact role permissions, verified parent-child checks, teacher assignment checks, student self-access checks, and activity coordinator ownership checks.
- Added six executable authorization policy tests covering unauthenticated/invalid roles, student isolation, verified parent links, teacher assignments, coordinator restrictions, and admin access.

## Known blockers

- No database or auth credentials are configured.
- Better Auth owns authentication sessions; no separate business-session workflow exists yet.
- Full role dashboards and feature APIs do not exist yet; current dashboard routes are intentionally placeholders only.
- No business API routes or server actions exist yet beyond Better Auth; Phase 2.3 provides the authorization boundary future handlers must use.
- The Mongoose `User.authUserId` mapping is now immutable, unique, and used for authorization. Existing users without a mapping remain blocked because automatic email-based backfill would be unsafe; a trusted migration decision is required.
- Contact form currently acknowledges locally; production delivery needs a configured mail service.
- npm reported 7 dependency vulnerabilities after install; these need a deliberate dependency review rather than an automatic force-fix.
- Read-only MongoDB Atlas ping passed using the existing environment without printing the URI or credentials.
- Better Auth endpoint smoke test reached `/api/auth/get-session` but was blocked by the existing placeholder auth secret; no `.env.local` values were changed.
- Live sign-up, sign-in, session-cookie, and password-reset flows still require a real `BETTER_AUTH_SECRET` and manual browser/API testing.
