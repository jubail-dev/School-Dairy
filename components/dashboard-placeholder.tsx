import Link from 'next/link';

import { SignOutButton } from '@/components/sign-out-button';
import type { Role } from '@/lib/roles';

export function DashboardPlaceholder({ name, email, role }: { name: string; email: string; role: Role }) {
  return <main className="page"><div className="container"><div className="eyebrow">{role.replaceAll('_', ' ')}</div><h1>Welcome, {name}.</h1><p className="page-lead">Dashboard coming soon.</p><div className="auth-card dashboard-card"><dl className="account-details"><div><dt>Name</dt><dd>{name}</dd></div><div><dt>Email</dt><dd>{email}</dd></div><div><dt>Role</dt><dd>{role}</dd></div></dl><div className="hero-actions"><SignOutButton /><Link className="button secondary" href="/">Return home</Link></div></div></div></main>;
}
