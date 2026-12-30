# School Diary Architecture

## Baseline audit (2026-12-30)

The workspace contained only `PROJECT_REQUIREMENTS.md`. No package manifest, application source, Prisma schema, Better Auth configuration, database adapter, tests, or deployment configuration was present. The requirements specify MongoDB/Mongoose and Better Auth; there is no existing architecture to preserve or migrate yet.

## Phase 1 foundation

- Next.js App Router with strict TypeScript.
- Public pages are server-rendered and contain no invented school data.
- `lib/roles.ts` is the single source for the exact five roles and role-to-dashboard mapping.
- Authentication, persistence, and protected route middleware are intentionally not claimed complete; they require the next implementation phase.

## Phase 2.1 database foundation

- MongoDB is the persistence architecture; no Prisma dependency is used.
- `lib/db/connect.ts` provides a server-only cached Mongoose connection using `DATABASE_URL`. It reuses the connection across Next.js hot reloads, disables command buffering, limits the pool, and resets the cached promise after a failed connection.
- `lib/db/models.ts` defines the initial collection set with timestamps, validation, ObjectId references, indexes, and unique constraints for duplicate-sensitive records.
- Model registration uses `mongoose.models` to avoid `OverwriteModelError` during development.
- Runtime database access is not invoked by public pages in this phase. A configured MongoDB instance is required before connectivity can be verified.

## Phase 2.2 Better Auth integration

- Better Auth `1.7.32` is configured in `lib/auth.ts` with the official MongoDB adapter and the same `DATABASE_URL` as the application database.
- Better Auth uses a cached native MongoDB driver client in `lib/db/mongo-client.ts`. Mongoose remains the domain-model connection; both use the same Atlas database without sharing model registrations.
- Auth collections are explicitly named `authUser`, `authSession`, `authAccount`, and `authVerification`. The existing Mongoose `User` model remains in the `users` collection, so Better Auth records do not collide with domain records.
- The catch-all handler at `/api/auth/[...all]` exposes Better Auth’s email/password endpoints. Password hashing and session token handling remain inside Better Auth.
- `lib/auth/server.ts` provides authoritative server-side session and role checks. Client role information is never used for authorization.
- Public sign-up is restricted by Better Auth hooks to `STUDENT` and `PARENT`; all new accounts default to `STUDENT`, status defaults to `ACTIVE`, and users cannot update their own role or status.
- Better Auth configuration is lazy and server-only so an absent `DATABASE_URL` or secret fails when auth is used rather than breaking static public-page builds.
- `/login` and `/register` use a client-only shared form component with Zod validation, Better Auth client calls, loading/error/success states, and role-based UX redirects. These redirects are convenience behavior; backend authorization remains authoritative.
- The shared public navbar reads the Better Auth client session for authenticated navigation and sign-out only. Role dashboard pages use `lib/auth/dashboard-guard.ts` and authoritative server checks before rendering a placeholder with the user’s name, email, and role. The five requested paths are `/admin/dashboard`, `/teacher/dashboard`, `/student/dashboard`, `/parent/dashboard`, and `/activity-coordinator/dashboard`; the older `/coordinator/dashboard` path redirects to the new coordinator path.

## Planned boundaries

- `lib/auth`: Better Auth server configuration and session verification.
- `lib/authorization`: backend role and resource ownership checks.
- `lib/db`: MongoDB/Mongoose connection and models.
- `lib/services`: business workflows and notification creation.
- `app/api`: validated server endpoints.
- `app/(dashboard)`: role-specific experiences.
- `lib/ai`: two backend-only agents with controlled tools and audit logs.

## Initial model domains

`User`, `Student`, `Teacher`, `Parent`, `SchoolClass`, `Section`, `Subject`, `AcademicSession`, `Timetable`, `DiaryEntry`, `Attendance`, `LeaveApplication`, `Homework`, `HomeworkSubmission`, `Examination`, `ExaminationResult`, `StudyPlan`, `ActivityCategory`, `Activity`, `ActivityParticipant`, `Announcement`, `Notification`, `AIConversation`, `AIMessage`, and `AIActionLog`.

## Architectural decision

The requirements call for MongoDB/Mongoose and Better Auth. The database foundation and Better Auth integration use the same MongoDB Atlas URI without migrations or seed data. Better Auth’s own collections are intentionally separated from the Mongoose domain collections.
