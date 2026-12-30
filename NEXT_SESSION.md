# Next Session

1. Install dependencies and run `npm run typecheck`, `npm run lint`, and `npm run build`.
2. Provide a development MongoDB URI and verify connection/index creation against a real service.
3. Configure Better Auth server-side sessions without exposing role changes to users.
4. Configure a real `BETTER_AUTH_SECRET` and perform a reviewed, non-destructive backfill of `User.authUserId` only after trusted Better Auth/domain-user pairings are supplied.
5. Add the first real protected business API/server action using `lib/authorization`, with Zod input validation and query-level ownership filters; do not accept client roles or ownership IDs as authority.
6. Add database-backed authorization integration tests after a safe test database strategy is available.
