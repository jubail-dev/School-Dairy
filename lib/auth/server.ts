import 'server-only';

import { headers } from 'next/headers';
import { APIError } from 'better-auth/api';

import { getAuth } from '@/lib/auth';
import { isRole, type Role } from '@/lib/roles';

export type AuthSession = NonNullable<Awaited<ReturnType<Awaited<ReturnType<typeof getAuth>>['api']['getSession']>>>;

export async function getServerSession(requestHeaders?: Headers): Promise<AuthSession | null> {
  const auth = await getAuth();
  return auth.api.getSession({ headers: requestHeaders ?? (await headers()) });
}

export async function requireSession(requestHeaders?: Headers): Promise<AuthSession> {
  const session = await getServerSession(requestHeaders);
  if (!session || session.user.status !== 'ACTIVE') {
    throw new APIError('UNAUTHORIZED', { message: 'Authentication is required.' });
  }
  return session;
}

export async function requireRole(allowedRoles: readonly Role[], requestHeaders?: Headers): Promise<AuthSession> {
  const session = await requireSession(requestHeaders);
  const role = session.user.role;
  if (typeof role !== 'string' || !isRole(role) || !allowedRoles.includes(role)) {
    throw new APIError('FORBIDDEN', { message: 'You do not have permission to access this resource.' });
  }
  return session;
}
