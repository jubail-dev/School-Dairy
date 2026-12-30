import { isRole, type Role } from '@/lib/roles';

export const PERMISSIONS = [
  'USER_ADMINISTRATION',
  'ACADEMIC_STRUCTURE_ADMINISTRATION',
  'ACADEMIC_RECORDS_ADMINISTRATION',
  'ACTIVITY_ADMINISTRATION',
  'OWN_PROFILE_READ',
  'OWN_PROFILE_UPDATE',
  'OWN_ACADEMIC_READ',
  'OWN_SUBMISSION_MANAGE',
  'OWN_STUDY_PLAN_MANAGE',
  'LINKED_CHILD_READ',
  'LINKED_CHILD_LEAVE_CREATE',
  'ASSIGNED_CLASS_READ',
  'ASSIGNED_ACADEMIC_MANAGE',
  'ASSIGNED_LEAVE_REVIEW',
  'AUTHORIZED_ACTIVITY_MANAGE',
  'AUTHORIZED_ACTIVITY_PARTICIPATION_MANAGE',
  'SHARED_NOTIFICATION_READ',
  'OWN_AI_CONVERSATION_MANAGE',
] as const;

export type Permission = (typeof PERMISSIONS)[number];

const ADMIN_PERMISSIONS: readonly Permission[] = [
  'USER_ADMINISTRATION',
  'ACADEMIC_STRUCTURE_ADMINISTRATION',
  'ACADEMIC_RECORDS_ADMINISTRATION',
  'ACTIVITY_ADMINISTRATION',
  'OWN_PROFILE_READ',
  'OWN_PROFILE_UPDATE',
  'SHARED_NOTIFICATION_READ',
  'OWN_AI_CONVERSATION_MANAGE',
];

export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  ADMIN: ADMIN_PERMISSIONS,
  TEACHER: ['OWN_PROFILE_READ', 'OWN_PROFILE_UPDATE', 'ASSIGNED_CLASS_READ', 'ASSIGNED_ACADEMIC_MANAGE', 'ASSIGNED_LEAVE_REVIEW', 'SHARED_NOTIFICATION_READ', 'OWN_AI_CONVERSATION_MANAGE'],
  STUDENT: ['OWN_PROFILE_READ', 'OWN_PROFILE_UPDATE', 'OWN_ACADEMIC_READ', 'OWN_SUBMISSION_MANAGE', 'OWN_STUDY_PLAN_MANAGE', 'SHARED_NOTIFICATION_READ', 'OWN_AI_CONVERSATION_MANAGE'],
  PARENT: ['OWN_PROFILE_READ', 'OWN_PROFILE_UPDATE', 'LINKED_CHILD_READ', 'LINKED_CHILD_LEAVE_CREATE', 'SHARED_NOTIFICATION_READ', 'OWN_AI_CONVERSATION_MANAGE'],
  ACTIVITY_COORDINATOR: ['OWN_PROFILE_READ', 'OWN_PROFILE_UPDATE', 'AUTHORIZED_ACTIVITY_MANAGE', 'AUTHORIZED_ACTIVITY_PARTICIPATION_MANAGE', 'SHARED_NOTIFICATION_READ', 'OWN_AI_CONVERSATION_MANAGE'],
};

export function hasPermission(role: unknown, permission: Permission): role is Role {
  return typeof role === 'string' && isRole(role) && ROLE_PERMISSIONS[role].includes(permission);
}

export function rolesForPermission(permission: Permission): readonly Role[] {
  return (Object.keys(ROLE_PERMISSIONS) as Role[]).filter((role) => ROLE_PERMISSIONS[role].includes(permission));
}

export type OwnershipContext = {
  role: Role;
  domainUserId: string;
  studentId?: string;
  parentId?: string;
  verifiedParentChildren?: readonly string[];
  teacherAssignedClasses?: readonly string[];
  teacherAssignedSections?: readonly string[];
  teacherAssignedSubjects?: readonly string[];
};

function sameId(left: unknown, right: unknown): boolean {
  return typeof left === 'string' && typeof right === 'string' && left === right;
}

function includesId(values: readonly string[] | undefined, value: string): boolean {
  return Boolean(values?.some((candidate) => sameId(candidate, value)));
}

export function canAccessStudentRecord(context: OwnershipContext, studentId: string, resource: { classId?: string; sectionId?: string } = {}): boolean {
  if (context.role === 'ADMIN') return true;
  if (context.role === 'STUDENT') return sameId(context.studentId, studentId);
  if (context.role === 'PARENT') return includesId(context.verifiedParentChildren, studentId);
  if (context.role === 'TEACHER') {
    const classAllowed = !resource.classId || includesId(context.teacherAssignedClasses, resource.classId);
    const sectionAllowed = !resource.sectionId || includesId(context.teacherAssignedSections, resource.sectionId);
    return Boolean(resource.classId || resource.sectionId) && classAllowed && sectionAllowed;
  }
  return false;
}

export function canManageAssignedAcademicResource(context: OwnershipContext, resource: { classId?: string; sectionId?: string; subjectId?: string }): boolean {
  if (context.role === 'ADMIN') return true;
  if (context.role !== 'TEACHER') return false;
  const classAllowed = !resource.classId || includesId(context.teacherAssignedClasses, resource.classId);
  const sectionAllowed = !resource.sectionId || includesId(context.teacherAssignedSections, resource.sectionId);
  const subjectAllowed = !resource.subjectId || includesId(context.teacherAssignedSubjects, resource.subjectId);
  return Boolean(resource.classId || resource.sectionId || resource.subjectId) && classAllowed && sectionAllowed && subjectAllowed;
}

export function canManageAuthorizedActivity(context: OwnershipContext, coordinatorUserId: string): boolean {
  return context.role === 'ADMIN' || (context.role === 'ACTIVITY_COORDINATOR' && sameId(context.domainUserId, coordinatorUserId));
}

export function canAccessOwnResource(context: OwnershipContext, ownerUserId: string): boolean {
  return sameId(context.domainUserId, ownerUserId);
}
