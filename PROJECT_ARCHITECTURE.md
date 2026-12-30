# School Diary Architecture

## Baseline audit (2026-12-30)

The workspace contained only `PROJECT_REQUIREMENTS.md`. No package manifest, application source, Prisma schema, Better Auth configuration, database adapter, tests, or deployment configuration was present. The requirements specify MongoDB/Mongoose and Better Auth; there is no existing architecture to preserve or migrate yet.

## Phase 1 foundation

- Next.js App Router with strict TypeScript.
- Public pages are server-rendered and contain no invented school data.
- `lib/roles.ts` is the single source for the exact five roles and role-to-dashboard mapping.
- Authentication, persistence, and protected route middleware are intentionally not claimed complete; they require the next implementation phase.

## Planned boundaries

- `lib/auth`: Better Auth server configuration and session verification.
- `lib/authorization`: backend role and resource ownership checks.
- `lib/db`: MongoDB/Mongoose connection and models.
- `lib/services`: business workflows and notification creation.
- `app/api`: validated server endpoints.
- `app/(dashboard)`: role-specific experiences.
- `lib/ai`: two backend-only agents with controlled tools and audit logs.

## Architectural decision

The requirements call for MongoDB/Mongoose. Because no existing database implementation exists in this workspace, MongoDB will be introduced deliberately in a later phase; no destructive migration is needed.
