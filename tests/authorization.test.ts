import assert from 'node:assert/strict';
import test from 'node:test';

import {
  canAccessOwnResource,
  canAccessStudentRecord,
  canManageAssignedAcademicResource,
  canManageAuthorizedActivity,
  hasPermission,
} from '@/lib/authorization/policy';

const student = { role: 'STUDENT' as const, domainUserId: 'user-student', studentId: 'student-1' };
const parent = { role: 'PARENT' as const, domainUserId: 'user-parent', verifiedParentChildren: ['student-1'] };
const teacher = { role: 'TEACHER' as const, domainUserId: 'user-teacher', teacherAssignedClasses: ['class-1'], teacherAssignedSections: ['section-1'], teacherAssignedSubjects: ['subject-1'] };
const coordinator = { role: 'ACTIVITY_COORDINATOR' as const, domainUserId: 'user-coordinator' };
const admin = { role: 'ADMIN' as const, domainUserId: 'user-admin' };

test('unauthenticated and unknown role values never receive a permission', () => {
  assert.equal(hasPermission(undefined, 'USER_ADMINISTRATION'), false);
  assert.equal(hasPermission('ADMINISTRATOR', 'USER_ADMINISTRATION'), false);
  assert.equal(hasPermission('STUDENT', 'USER_ADMINISTRATION'), false);
});

test('students can access only their own student record', () => {
  assert.equal(canAccessStudentRecord(student, 'student-1'), true);
  assert.equal(canAccessStudentRecord(student, 'student-2'), false);
  assert.equal(canAccessOwnResource(student, 'user-student'), true);
  assert.equal(canAccessOwnResource(student, 'user-other'), false);
});

test('parents can access only verified linked children', () => {
  assert.equal(canAccessStudentRecord(parent, 'student-1'), true);
  assert.equal(canAccessStudentRecord(parent, 'student-2'), false);
  assert.equal(canAccessStudentRecord({ ...parent, verifiedParentChildren: undefined }, 'student-1'), false);
});

test('teachers can access only assigned academic resources', () => {
  assert.equal(canAccessStudentRecord(teacher, 'student-1', { classId: 'class-1', sectionId: 'section-1' }), true);
  assert.equal(canAccessStudentRecord(teacher, 'student-1', { classId: 'class-2' }), false);
  assert.equal(canManageAssignedAcademicResource(teacher, { classId: 'class-1', subjectId: 'subject-1' }), true);
  assert.equal(canManageAssignedAcademicResource(teacher, { classId: 'class-1', subjectId: 'subject-2' }), false);
});

test('activity coordinators cannot use administrative or academic permissions', () => {
  assert.equal(hasPermission(coordinator.role, 'AUTHORIZED_ACTIVITY_MANAGE'), true);
  assert.equal(hasPermission(coordinator.role, 'USER_ADMINISTRATION'), false);
  assert.equal(hasPermission(coordinator.role, 'ASSIGNED_ACADEMIC_MANAGE'), false);
  assert.equal(canManageAuthorizedActivity(coordinator, 'user-coordinator'), true);
  assert.equal(canManageAuthorizedActivity(coordinator, 'user-other'), false);
});

test('admin retains explicit administrative access while activity ownership remains explicit', () => {
  assert.equal(hasPermission(admin.role, 'USER_ADMINISTRATION'), true);
  assert.equal(canAccessStudentRecord(admin, 'student-other'), true);
  assert.equal(canManageAuthorizedActivity(admin, 'user-any-coordinator'), true);
});
