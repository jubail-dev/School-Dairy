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

The requirements call for MongoDB/Mongoose. The database foundation is now introduced without migrations or seed data. Better Auth will use the same MongoDB architecture in the next phase; its user/session adapter is not implemented here.
