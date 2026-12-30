# Requirements Checklist

Status values: IMPLEMENTED, PARTIALLY IMPLEMENTED, BLOCKED, NOT IMPLEMENTED.

| Area | Status | Evidence / next step |
|---|---|---|
| Exact five roles | IMPLEMENTED FOR AUTHORIZATION FOUNDATION | `lib/roles.ts` and `lib/authorization/policy.ts` define and enforce exactly `ADMIN`, `TEACHER`, `STUDENT`, `PARENT`, and `ACTIVITY_COORDINATOR`. |
| Public navigation and footer | PARTIALLY IMPLEMENTED | `app/layout.tsx` includes responsive public shell; auth-aware navigation pending. |
| Home page | PARTIALLY IMPLEMENTED | `app/page.tsx` includes hero, features, workflow framing, AI framing, and CTAs; real auth CTAs pending. |
| About page | IMPLEMENTED | `app/about/page.tsx` exists with mission, vision, and responsible AI content. |
| Features page | PARTIALLY IMPLEMENTED | `app/features/page.tsx` catalogs required areas; functional modules pending. |
| Contact page | PARTIALLY IMPLEMENTED | Form validates browser-side and acknowledges locally; mail persistence/integration pending. |
| Error and access pages | PARTIALLY IMPLEMENTED | Custom error, unauthorized, and access-denied routes exist; production monitoring is pending. |
| Better Auth login | PARTIALLY IMPLEMENTED | Functional `/login` UI calls Better Auth email/password sign-in with validation, loading/error states, and role redirects; live flow needs a real auth secret and manual browser/API testing. |
| Server session retrieval and role authorization | IMPLEMENTED FOR PHASE 2.2 | `lib/auth/server.ts` provides `getServerSession`, `requireSession`, and `requireRole`; all five placeholder dashboard routes apply server-side session and exact-role checks. Protected feature routes are not part of this phase. |
| Public registration restriction | IMPLEMENTED | Functional `/register` UI exposes only `STUDENT`/`PARENT`; Better Auth validation/hooks also permit only those roles, default to `STUDENT`, reject privileged role assignment, and block role/status updates. |
| Auth collection isolation | IMPLEMENTED | Better Auth uses `authUser`, `authSession`, `authAccount`, and `authVerification`; Mongoose domain models remain separate. |
| MongoDB/Mongoose data layer | PARTIALLY IMPLEMENTED | `lib/db/connect.ts` and `lib/db/models.ts` implement the server-only cached connection and initial 25 model domains; live connectivity is blocked until a MongoDB service/URI is configured. |
| Database references, validation, timestamps, and indexes | IMPLEMENTED | Schemas include ObjectId references, required/enum/range validation, timestamps, indexes, and unique constraints for duplicate-sensitive records. |
| Backend RBAC and ownership | PARTIALLY IMPLEMENTED | `lib/authorization/index.ts` provides server-only session/role/permission checks, student self-access, verified parent-child access, teacher assignment checks, and coordinator activity ownership checks. No business API/server-action workflows exist yet to apply them. |
| Consistent unauthorized/forbidden responses | IMPLEMENTED FOR AUTHORIZATION FOUNDATION | `authorizationResponse()` converts authorization failures to generic 401/403 JSON responses without private-data leakage. |
| Parent-student relationship safety | PARTIALLY IMPLEMENTED | Access requires a persisted verified Parent profile and child reference; no public linking workflow is exposed. Authorized admin linking/removal workflow remains a later requirement. |
| Authorization tests | PARTIALLY IMPLEMENTED | Six executable policy tests cover unauthenticated/invalid roles, IDOR-style student access, unlinked parents, unassigned teachers, coordinator privilege boundaries, and valid admin access. Database-backed route tests await business endpoints and configured credentials. |
| Immutable Better Auth/domain-user mapping | PARTIALLY IMPLEMENTED | `User.authUserId` is unique, sparse, immutable, and used by `getAuthorizationContext`; newly created Better Auth users are mapped server-side. Existing records require a trusted reviewed backfill and are not auto-linked. |
| Role dashboard experiences | PLACEHOLDER ONLY | All five role paths render a guarded “Dashboard coming soon” page with account details and sign-out; full dashboards remain future work. |
| Teacher workflows | NOT IMPLEMENTED | Pending Phase 5. |
| Student workflows | NOT IMPLEMENTED | Pending Phase 6. |
| Parent workflows | NOT IMPLEMENTED | Pending Phase 7. |
| Coordinator workflows | NOT IMPLEMENTED | Pending Phase 8. |
| Academic Intelligence Agent | NOT IMPLEMENTED | Pending secure backend AI integration. |
| School Operations Agent | NOT IMPLEMENTED | Pending controlled tools and confirmation flow. |
| Notifications/uploads/reports | NOT IMPLEMENTED | Pending persistence and storage services. |
| Testing/deployment | NOT IMPLEMENTED | Tooling foundation exists; verification pending dependency installation. |
