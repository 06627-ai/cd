# Security Specification (`จิตรลดากฎ.cds`)

## 1. Data Invariants
1. Students and parents can read published school rules (`/rules/{ruleId}`), but CANNOT create, update, or delete rules.
2. Only active admins/teachers (`role in ['admin', 'teacher'] && status == 'active'`) or the bootstrapped admin (`06627@cds.ac.th`) with `email_verified == true` can create, edit, or delete rules in `/rules/{ruleId}`.
3. Users can read their own profile (`/users/{userId}`) and create their own profile ONLY with `role == 'student'` or `role == 'parent'` and `status == 'active'` (self-assigned privilege escalation to `admin` or `teacher` is strictly blocked, except for the bootstrapped admin email).
4. Users can update only their own non-privilege fields (`displayName`, `audienceType`, `gradeLevel`, `updatedAt`). Only an active admin can change `role` or `status` of another user account.
5. Personal admin passcodes (`/adminPasscodes/{userId}`) store a 64-char SHA-256 hex digest and are readable only by the owner or an active admin, and writable only by an active admin.
6. All documents enforce strict `hasAll`/`hasOnly` field sets, string length bounds, valid regex IDs, and server-side `request.time` timestamps.

## 2. The Dirty Dozen Attack Payloads (Must All Be Denied)
1. **Privilege Escalation on Create**: Student creates `/users/stu1` with `role: "admin"` -> DENIED.
2. **Privilege Escalation on Update**: Student updates `/users/stu1` adding `role: "admin"` -> DENIED.
3. **Ghost / Shadow Field Injection**: Admin updates `/rules/r1` with extra field `isBypass: true` -> DENIED.
4. **Student Rule Tampering**: Student attempts `create` or `update` on `/rules/r1` -> DENIED.
5. **Suspended Admin Write**: User with `role: "admin"` and `status: "suspended"` attempts to update `/rules/r1` -> DENIED.
6. **PII Leak (Get Other User)**: Student A attempts `get` on `/users/studentB` -> DENIED.
7. **PII Leak (List Users)**: Student attempts `list` on `/users` -> DENIED.
8. **Passcode Hash Scraping**: Student attempts `get` on `/adminPasscodes/teacher1` -> DENIED.
9. **Client Timestamp Forgery**: Admin creates `/rules/r1` with client-supplied past timestamp instead of `request.time` -> DENIED.
10. **ID Poisoning**: Attacker writes to `/rules/<200-char-invalid-id!@#>` -> DENIED.
11. **Unbounded Array / Resource Poisoning**: Admin writes `/rules/r1` with `points` array of 25 items or 2000-char title -> DENIED.
12. **Unverified Email Admin Spoof**: Token with `email: "06627@cds.ac.th"` and `email_verified: false` attempts admin write -> DENIED.
