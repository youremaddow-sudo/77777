# Madrasa Portal — Security Specification & Payload-First TDD

## 1. Data Invariants
1. **Master Gate Ownership**: All institutional subcollections (`/students`, `/payments`, `/busRoutes`, `/classes`, `/attendanceSessions`) belong to `/schools/{schoolId}` and are strictly readable/writable only when the parent `/schools/{schoolId}` document exists and its `ownerId == request.auth.uid` (or `isAdmin()`).
2. **PII Isolation**: User profiles (`/users/{userId}`) and student records (containing `guardianPhone`) are never exposed to blanket `isSignedIn()` reads. Only the document owner (`request.auth.uid`) or verified admin (`museyusuf611@gmail.com` with `email_verified == true` or `/admins/{uid}`) may read or list them.
3. **Immutable Ownership & Timestamps**: `ownerId`, `schoolId`, `uid`, and `createdAt` cannot be modified after creation. `createdAt` and `updatedAt` must strictly equal `request.time`.
4. **Strict Key & Type Constraints**: Every write passes through `isValid[Entity](incoming())` enforcing `hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update, numeric bounds, regex ID validation (`^[a-zA-Z0-9_\-]+$`), and string `.size()` limits.
5. **Terminal State Locking**: Payment documents with `status == 'Paid'` cannot be downgraded or altered by non-admin updates.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unauthenticated Student Read**: `GET /schools/u1/students/s1` with `auth == null`.
2. **Cross-Tenant School Scrape (List)**: `LIST /schools/u1/students` with `auth.uid == 'u2'`.
3. **Cross-Tenant Student Creation**: `CREATE /schools/u1/students/s99` with `auth.uid == 'u2'` and `ownerId: 'u2'`.
4. **Shadow Field Injection on User Profile**: `CREATE /users/u1` including `isAdmin: true` or `shadowRole: 'superadmin'`.
5. **Self-Privilege Escalation on Update**: `UPDATE /users/u1` attempting to mutate `uid` or `createdAt`.
6. **Spoofed Admin Email without Verification**: `GET /schools/u1/students/s1` with `email: 'museyusuf611@gmail.com'`, `email_verified: false`.
7. **Forged Timestamp Injection**: `CREATE /schools/u1/payments/p1` with client-supplied `createdAt: '2020-01-01T00:00:00Z'` instead of `request.time`.
8. **ID Poisoning Attack**: `CREATE /schools/u1/students/<1500-char-invalid-id>` with non-alphanumeric path ID.
9. **Denial-of-Wallet Oversized String**: `CREATE /schools/u1/students/s2` with 50KB `name` string exceeding `size() <= 120`.
10. **Terminal Payment Tampering**: `UPDATE /schools/u1/payments/p1` where `existing().status == 'Paid'` trying to change `amount` as non-admin.
11. **Unbounded Array Attack**: `CREATE /schools/u1/attendanceSessions/a1` with `notableItems` array of 50 elements (`> 20` limit).
12. **Blanket Collection List**: `LIST /users` by an authenticated non-admin user.
