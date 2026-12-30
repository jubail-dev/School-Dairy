# Decisions Log

## 2026-12-30 — Start from an audited clean slate

The repository contains only the requirements document. We are creating a minimal runnable Next.js foundation instead of fabricating an existing implementation or claiming that authentication/database features already work.

## 2026-12-30 — Preserve the specified data architecture

The specification requires MongoDB/Mongoose and Better Auth. No migration has been performed. Persistence and auth will be added as explicit, separately verified phases.

## 2026-12-30 — Exact role contract

The application exposes exactly `ADMIN`, `TEACHER`, `STUDENT`, `PARENT`, and `ACTIVITY_COORDINATOR` in `lib/roles.ts`. Public registration is limited to `STUDENT` and `PARENT` at the contract level.

## 2026-12-30 — Mongoose connection and model boundary

MongoDB is implemented with Mongoose. The connection is server-only and cached globally for Next.js development reloads. Models are centralized in `lib/db/models.ts` and use `mongoose.models` reuse guards. No auth logic, route handlers, seed data, or dashboard behavior is part of this phase.

## 2026-12-30 — No Prisma architecture

The project requirements specify MongoDB/Mongoose, so the unused Prisma dependency from the initial scaffold was removed before adding the database layer.

## 2026-12-30 — Better Auth uses the official native Mongo adapter

Better Auth `1.7.32` uses its official MongoDB adapter with the native MongoDB driver. Mongoose continues to serve application-domain models. This avoids registering Mongoose schemas over Better Auth’s auth records and prevents collection conflicts.

## 2026-12-30 — Auth collection names are explicit

Better Auth records use `authUser`, `authSession`, `authAccount`, and `authVerification`; the existing Mongoose `User` model remains separate. Better Auth additional fields carry `role`, `status`, and `phone`, while server hooks prevent self-assigned privileged roles and role/status changes.

## 2026-12-30 — No unsafe fallback secret

The auth instance requires a non-placeholder `BETTER_AUTH_SECRET` at runtime. No fallback secret is embedded in source code, and no `.env.local` values are read or printed.

## 2026-12-30 — Centralized Phase 2.3 authorization boundary

Authorization is centralized in `lib/authorization/index.ts` and `lib/authorization/policy.ts`. Server handlers must require the session and exact role before access, then apply server-resolved ownership checks. Client roles, route visibility, hidden fields, submitted user IDs, and submitted role values are never authorization inputs.

## 2026-12-30 — Conservative relationship policy

Parent access requires `Parent.isVerified === true` and membership in the persisted `children` references. There is no public parent-child linking flow. Teacher access requires assignment arrays stored on the Teacher profile. Activity Coordinator access is limited to activities assigned to the resolved coordinator user; no broader academic or administrative access is granted. Missing business workflows remain blocked rather than being invented.

## 2026-12-30 — Immutable Better Auth identity mapping

The Mongoose `User` model now stores `authUserId` as a unique sparse immutable field. New Better Auth user creation creates the corresponding domain User record with that exact server-generated Better Auth ID. Authorization resolves only by `session.user.id` and `User.authUserId`; email, submitted user IDs, and client roles are not authorization inputs.

Existing records are not automatically linked. Email matching is insufficient for a safe migration, so existing users require a trusted reviewed pairing or explicit migration decision. Until then, an existing account without `authUserId` is denied domain authorization rather than guessed or silently linked.
