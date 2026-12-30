'use client';

import Link from 'next/link';

import { SignOutButton } from '@/components/sign-out-button';
import { authClient } from '@/lib/auth-client';
import { dashboardForRole, isRole, type Role } from '@/lib/roles';

function roleFromUser(user: unknown): Role | null {
  if (!user || typeof user !== 'object' || !('role' in user)) return null;
  const role = user.role;
  return typeof role === 'string' && isRole(role) ? role : null;
}

export function SiteNav() {
  const session = authClient.useSession();
  const role = roleFromUser(session.data?.user);
  const userName = session.data?.user.name?.trim() || 'Member';

  return <><Link href="/" className="brand"><span className="brand-mark">S</span>School Diary</Link><nav className="nav-links"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/features">Features</Link><Link href="/contact">Contact</Link></nav><div className="actions">{session.data?.user ? <><span className="nav-user">{role ? <Link href={dashboardForRole(role)} className="nav-user-name">{userName}</Link> : userName}</span>{role ? <Link className="button secondary" href={dashboardForRole(role)}>Dashboard</Link> : null}<SignOutButton compact /></> : <><Link className="button secondary" href="/login">Log in</Link><Link className="button primary" href="/register">Get started</Link></>}</div></>;
}
