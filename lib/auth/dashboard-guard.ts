import 'server-only';

import { APIError } from 'better-auth/api';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { requireRole } from '@/lib/auth/server';
import type { Role } from '@/lib/roles';

export async function requireDashboardRole(role: Role) {
  try {
    return await requireRole([role], await headers());
  } catch (error) {
    if (error instanceof APIError && error.statusCode === 401) redirect('/unauthorized');
    if (error instanceof APIError && error.statusCode === 403) redirect('/access-denied');
    throw error;
  }
}
