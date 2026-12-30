import 'server-only';

import { APIError } from 'better-auth/api';
import { NextResponse } from 'next/server';
import { Types } from 'mongoose';

import { requireRole, requireSession, type AuthSession } from '@/lib/auth/server';
import { ParentModel, StudentModel, TeacherModel, UserModel } from '@/lib/db/models';
import { hasPermission, rolesForPermission, type OwnershipContext, type Permission, canAccessOwnResource, canAccessStudentRecord, canManageAssignedAcademicResource, canManageAuthorizedActivity } from '@/lib/authorization/policy';
import { ROLES, type Role } from '@/lib/roles';

export class AuthorizationFailure extends Error {
  readonly status: 401 | 403;

  constructor(status: 401 | 403, message: string) {
    super(message);
    this.name = 'AuthorizationFailure';
    this.status = status;
  }
}

export function unauthorized(): never {
  throw new AuthorizationFailure(401, 'Authentication is required.');
}

export function forbidden(): never {
  throw new AuthorizationFailure(403, 'You do not have permission to access this resource.');
}

export function authorizationResponse(error: unknown): NextResponse | null {
  if (error instanceof AuthorizationFailure) return NextResponse.json({ error: error.message }, { status: error.status });
  if (error instanceof APIError && (error.statusCode === 401 || error.statusCode === 403)) {
    return NextResponse.json({ error: error.statusCode === 401 ? 'Authentication is required.' : 'You do not have permission to access this resource.' }, { status: error.statusCode });
  }
  return null;
}

export async function requireAuthenticated(requestHeaders?: Headers): Promise<AuthSession> {
  try {
    return await requireSession(requestHeaders);
  } catch {
    return unauthorized();
  }
}

export async function requireAuthorizedRole(allowedRoles: readonly Role[], requestHeaders?: Headers): Promise<AuthSession> {
  try {
    return await requireRole(allowedRoles, requestHeaders);
  } catch (error) {
    if (error instanceof APIError && error.statusCode === 401) return unauthorized();
    return forbidden();
  }
}

export async function requirePermission(permission: Permission, requestHeaders?: Headers): Promise<AuthSession> {
  const session = await requireAuthorizedRole(rolesForPermission(permission), requestHeaders);
  if (!hasPermission(session.user.role, permission)) return forbidden();
  return session;
}

function asId(value: unknown): string | null {
  if (value instanceof Types.ObjectId) return value.toHexString();
  return typeof value === 'string' && Types.ObjectId.isValid(value) ? value : null;
}

export async function getAuthorizationContext(requestHeaders?: Headers): Promise<OwnershipContext> {
  const session = await requireAuthorizedRole(ROLES, requestHeaders);
  const domainUser = await UserModel.findOne({ authUserId: session.user.id, status: 'ACTIVE' }).select('_id role authUserId').lean() as unknown as { _id: Types.ObjectId; role: Role; authUserId: string } | null;
  if (!domainUser) return forbidden();
  const domainUserId = asId(domainUser?._id);
  if (!domainUserId || domainUser?.role !== session.user.role) return forbidden();

  const context: OwnershipContext = { role: session.user.role as Role, domainUserId };
  if (context.role === 'STUDENT') {
    const student = await StudentModel.findOne({ user: domainUser._id }).select('_id').lean() as unknown as { _id: Types.ObjectId } | null;
    context.studentId = asId(student?._id) ?? undefined;
  }
  if (context.role === 'PARENT') {
    const parent = await ParentModel.findOne({ user: domainUser._id, isVerified: true }).select('_id children').lean() as unknown as { _id: Types.ObjectId; children: Types.ObjectId[] } | null;
    context.parentId = asId(parent?._id) ?? undefined;
    context.verifiedParentChildren = parent?.children.map((child) => asId(child)).filter((child): child is string => Boolean(child)) ?? [];
  }
  if (context.role === 'TEACHER') {
    const teacher = await TeacherModel.findOne({ user: domainUser._id }).select('assignedClasses assignedSections assignedSubjects').lean() as unknown as { assignedClasses: Types.ObjectId[]; assignedSections: Types.ObjectId[]; assignedSubjects: Types.ObjectId[] } | null;
    context.teacherAssignedClasses = teacher?.assignedClasses.map((id) => asId(id)).filter((id): id is string => Boolean(id)) ?? [];
    context.teacherAssignedSections = teacher?.assignedSections.map((id) => asId(id)).filter((id): id is string => Boolean(id)) ?? [];
    context.teacherAssignedSubjects = teacher?.assignedSubjects.map((id) => asId(id)).filter((id): id is string => Boolean(id)) ?? [];
  }
  return context;
}

export async function requireOwnResource(ownerUserId: string, requestHeaders?: Headers): Promise<OwnershipContext> {
  const context = await getAuthorizationContext(requestHeaders);
  if (!canAccessOwnResource(context, ownerUserId)) return forbidden();
  return context;
}

export async function requireStudentAccess(studentId: string, resource: { classId?: string; sectionId?: string } = {}, requestHeaders?: Headers): Promise<OwnershipContext> {
  const context = await getAuthorizationContext(requestHeaders);
  if (!canAccessStudentRecord(context, studentId, resource)) return forbidden();
  return context;
}

export async function requireAssignedAcademicResource(resource: { classId?: string; sectionId?: string; subjectId?: string }, requestHeaders?: Headers): Promise<OwnershipContext> {
  const context = await getAuthorizationContext(requestHeaders);
  if (!canManageAssignedAcademicResource(context, resource)) return forbidden();
  return context;
}

export async function requireAuthorizedActivity(coordinatorUserId: string, requestHeaders?: Headers): Promise<OwnershipContext> {
  const context = await getAuthorizationContext(requestHeaders);
  if (!canManageAuthorizedActivity(context, coordinatorUserId)) return forbidden();
  return context;
}
