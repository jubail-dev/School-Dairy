export const ROLES = ['ADMIN', 'TEACHER', 'STUDENT', 'PARENT', 'ACTIVITY_COORDINATOR'] as const;
export type Role = (typeof ROLES)[number];

export const DASHBOARD_BY_ROLE: Record<Role, `/${string}`> = {
  ADMIN: '/admin/dashboard',
  TEACHER: '/teacher/dashboard',
  STUDENT: '/student/dashboard',
  PARENT: '/parent/dashboard',
  ACTIVITY_COORDINATOR: '/activity-coordinator/dashboard',
};

export const PUBLIC_REGISTRATION_ROLES = ['STUDENT', 'PARENT'] as const;
export type PublicRegistrationRole = (typeof PUBLIC_REGISTRATION_ROLES)[number];

export function isRole(value: string): value is Role { return (ROLES as readonly string[]).includes(value); }
export function dashboardForRole(role: Role): string { return DASHBOARD_BY_ROLE[role]; }
