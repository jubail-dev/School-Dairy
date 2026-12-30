import { DashboardPlaceholder } from '@/components/dashboard-placeholder';
import { requireDashboardRole } from '@/lib/auth/dashboard-guard';

export const dynamic = 'force-dynamic';

export default async function ActivityCoordinatorDashboardPage() {
  const session = await requireDashboardRole('ACTIVITY_COORDINATOR');
  return <DashboardPlaceholder name={session.user.name} email={session.user.email} role="ACTIVITY_COORDINATOR" />;
}
