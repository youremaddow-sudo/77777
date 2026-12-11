/**
 * Payload-First Security Test Suite for Madrasa Firestore Rules.
 * Verifies that all "Dirty Dozen" attack vectors are denied and valid
 * institutional operations succeed under @firebase/rules-unit-testing.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_PAYLOADS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Student Read',
    operation: 'get',
    path: '/schools/userA/students/stu1',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Cross-Tenant Student List Scrape',
    operation: 'list',
    path: '/schools/userA/students',
    auth: { uid: 'userB', email: 'b@madrasa.edu', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Cross-Tenant Student Create',
    operation: 'create',
    path: '/schools/userA/students/stu99',
    auth: { uid: 'userB', email: 'b@madrasa.edu', email_verified: true },
    payload: { ownerId: 'userB', schoolId: 'userA', name: 'Intruder' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow Field Injection on User Profile',
    operation: 'create',
    path: '/users/userA',
    auth: { uid: 'userA', email: 'a@madrasa.edu', email_verified: true },
    payload: { uid: 'userA', isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Immutable UID Mutation on Update',
    operation: 'update',
    path: '/users/userA',
    auth: { uid: 'userA', email: 'a@madrasa.edu', email_verified: true },
    payload: { uid: 'otherUid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Unverified Admin Email Spoof',
    operation: 'get',
    path: '/schools/userA/students/stu1',
    auth: { uid: 'attacker', email: 'museyusuf611@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Forged Timestamp Injection',
    operation: 'create',
    path: '/schools/userA/payments/pay1',
    auth: { uid: 'userA', email: 'a@madrasa.edu', email_verified: true },
    payload: { ownerId: 'userA', schoolId: 'userA', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'ID Poisoning with Invalid Path Characters',
    operation: 'create',
    path: '/schools/userA/students/bad$id!@#',
    auth: { uid: 'userA', email: 'a@madrasa.edu', email_verified: true },
    payload: { ownerId: 'userA', schoolId: 'userA', name: 'Test' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Oversized Name String Denial-of-Wallet',
    operation: 'create',
    path: '/schools/userA/students/stu2',
    auth: { uid: 'userA', email: 'a@madrasa.edu', email_verified: true },
    payload: { ownerId: 'userA', schoolId: 'userA', name: 'A'.repeat(2000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Terminal Paid Receipt Tampering',
    operation: 'update',
    path: '/schools/userA/payments/payPaid',
    auth: { uid: 'userA', email: 'a@madrasa.edu', email_verified: true },
    payload: { amount: 1 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Unbounded Array in Attendance Session',
    operation: 'create',
    path: '/schools/userA/attendanceSessions/att1',
    auth: { uid: 'userA', email: 'a@madrasa.edu', email_verified: true },
    payload: { notableItems: Array.from({ length: 50 }, (_, i) => `item-${i}`) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Blanket Users Collection List',
    operation: 'list',
    path: '/users',
    auth: { uid: 'userA', email: 'a@madrasa.edu', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
];
