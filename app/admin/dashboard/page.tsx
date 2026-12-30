import { DashboardPlaceholder } from '@/components/dashboard-placeholder';
import { requireDashboardRole } from '@/lib/auth/dashboard-guard';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const session = await requireDashboardRole('ADMIN');
  return <DashboardPlaceholder name={session.user.name} email={session.user.email} role="ADMIN" />;
}
