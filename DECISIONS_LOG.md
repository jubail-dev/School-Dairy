# Decisions Log

## 2026-12-30 — Start from an audited clean slate

The repository contains only the requirements document. We are creating a minimal runnable Next.js foundation instead of fabricating an existing implementation or claiming that authentication/database features already work.

## 2026-12-30 — Preserve the specified data architecture

The specification requires MongoDB/Mongoose and Better Auth. No migration has been performed. Persistence and auth will be added as explicit, separately verified phases.

## 2026-12-30 — Exact role contract

The application exposes exactly `ADMIN`, `TEACHER`, `STUDENT`, `PARENT`, and `ACTIVITY_COORDINATOR` in `lib/roles.ts`. Public registration is limited to `STUDENT` and `PARENT` at the contract level.
