# EDX Digital Ecosystem — Security Specification & Dirty Dozen TDD

## 1. Data Invariants
1. **Default Deny**: All unmatched Firestore paths deny read and write access.
2. **Identity Integrity & RBAC**: No client may self-assign `role` beyond `'client'` or write to `/admins/{uid}`. Admin access requires either an `/admins/{uid}` document OR verified email matching the bootstrapped Super Admin (`alibagheri4369@gmail.com` with `email_verified == true`).
3. **PII Isolation**: Leads, contact messages, consultation bookings, pricing requests, waitlist entries, and academy inquiries can be created publicly (with strict schema, size, email, and server-timestamp checks) but can NEVER be read or listed by non-admin/non-staff users (except signed-in clients reading their own `pricing_requests` where `ownerUid == request.auth.uid`).
4. **Master Gate**: Project subcollections (`tasks`, `approvals`) check the parent `/projects/{projectId}` document so access revocation is synchronous.
5. **Temporal Integrity**: `createdAt` and `updatedAt` are validated against `request.time`.
6. **Immutability**: `ownerUid`, `clientUid`, `authorUid`, and `createdAt` cannot be modified on update.
7. **Strict Keys**: Every create enforces `hasAll` + `hasOnly`; every update enforces `affectedKeys().hasOnly(...)` inside named action branches plus `isValid*` wrapper.

## 2. Dirty Dozen Attack Payloads (Expected: PERMISSION_DENIED)
1. **Self-assigned Admin Role** on `/users/{uid}` create: `{ uid, displayName: "Eve", role: "super_admin", createdAt, updatedAt }`.
2. **Shadow Field Injection** on `/leads/{id}` create: valid lead plus `isVerified: true`.
3. **Unverified Admin Email Spoof**: token email matches admin with `email_verified: false` reading `/leads`.
4. **PII List Scrape**: unauthenticated or client user querying `/leads` or `/contact_messages`.
5. **Fake Client Timestamp**: `/contact_messages/{id}` create with `createdAt: "2020-01-01T00:00:00Z"`.
6. **1MB Poisoned Document ID**: create `/projects/<1500 chars>`.
7. **Cross-Client Project Read**: client A calling `get /projects/<clientBProjectId>`.
8. **Cross-Client Invoice Tampering**: client updating `status: "paid"` on `/invoices/{id}`.
9. **Expense Exposure**: client listing `/expenses`.
10. **Ghost Field Update on Ticket**: owner updating `status: "closed"` plus `ownerUid: "other"`.
11. **Non-Admin Pricing Manipulation**: client updating `/pricing_config/default`.
12. **Public CMS Defacement**: non-admin deleting `/cms_items/service-web`.
