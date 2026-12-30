import { DashboardPlaceholder } from '@/components/dashboard-placeholder';
import { requireDashboardRole } from '@/lib/auth/dashboard-guard';

export const dynamic = 'force-dynamic';

export default async function TeacherDashboardPage() {
  const session = await requireDashboardRole('TEACHER');
  return <DashboardPlaceholder name={session.user.name} email={session.user.email} role="TEACHER" />;
}
