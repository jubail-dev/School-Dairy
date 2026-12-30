# Requirements Checklist

Status values: IMPLEMENTED, PARTIALLY IMPLEMENTED, BLOCKED, NOT IMPLEMENTED.

| Area | Status | Evidence / next step |
|---|---|---|
| Exact five roles | PARTIALLY IMPLEMENTED | `lib/roles.ts` defines the five roles and dashboard paths; backend enforcement pending. |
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
| Backend RBAC and ownership | NOT IMPLEMENTED | Add server-side authorization services. |
| Role dashboard experiences | PLACEHOLDER ONLY | All five role paths render a guarded “Dashboard coming soon” page with account details and sign-out; full dashboards remain future work. |
| Teacher workflows | NOT IMPLEMENTED | Pending Phase 5. |
| Student workflows | NOT IMPLEMENTED | Pending Phase 6. |
| Parent workflows | NOT IMPLEMENTED | Pending Phase 7. |
| Coordinator workflows | NOT IMPLEMENTED | Pending Phase 8. |
| Academic Intelligence Agent | NOT IMPLEMENTED | Pending secure backend AI integration. |
| School Operations Agent | NOT IMPLEMENTED | Pending controlled tools and confirmation flow. |
| Notifications/uploads/reports | NOT IMPLEMENTED | Pending persistence and storage services. |
| Testing/deployment | NOT IMPLEMENTED | Tooling foundation exists; verification pending dependency installation. |
