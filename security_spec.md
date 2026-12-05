# Security Specification - Detektif Energi

## 1. Data Invariants
1. Default-deny catch-all rule blocks all paths not explicitly declared.
2. Only verified authenticated users (`request.auth != null && request.auth.token.email_verified == true`) can create or read their own quiz submissions, and only verified admins (`shaafadnan@gmail.com` or UID present in `/admins/{uid}`) can list/read/delete across all 50 students' submissions.
3. All `QuizSubmission` documents enforce exact key allowlisting (`hasAll` + `hasOnly`), type and range checks (`score` 0..100, `correctCount` 0..12, `case1..4Correct` 0..3, `studentNumber` 1..25, `className` in `['IV A', 'IV B']`, `gender` in `['L', 'P']`), `studentId` regex `^iv[ab]_[0-9]{2}$`, and server timestamp verification (`request.time`).
4. `submittedByUid` must equal `request.auth.uid` on create and is immutable on update. No PII (`email`, `phone`, `address`) is stored in `quizSubmissions`.
5. No client writes are allowed on `/admins/{adminId}` to prevent self-assigned role escalation.

## 2. The "Dirty Dozen" Attack Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated read/list on `/quizSubmissions` -> Denied (`isSignedIn()` fails).
2. Unverified email (`email_verified: false`) even with admin email `shaafadnan@gmail.com` -> Denied (`isVerifiedUser()` fails).
3. Spoofed `submittedByUid` pointing to another user's UID on create -> Denied (`incoming().submittedByUid == request.auth.uid` fails).
4. Shadow/ghost field injection (`{ ..., isTeacher: true }`) on create or update -> Denied (`hasOnly` fails).
5. Out-of-range score poisoning (`score: 999` or `score: -10`) -> Denied (`score >= 0 && score <= 100` fails).
6. Invalid `studentId` format (`"../../admins/1"` or 1500-char ID poisoning) -> Denied (`isValidId` and regex fail).
7. Invalid `className` (`"IV C"`) or `gender` (`"X"`) -> Denied (enum check fails).
8. Client-forged `createdAt` or `updatedAt` timestamp not equal to `request.time` -> Denied.
9. Non-admin student attempting `list` query without `submittedByUid == request.auth.uid` filter -> Denied (Pillar 8 `allow list` check fails).
10. Non-admin updating immutable fields (`studentId`, `className`, `createdAt`, `submittedByUid`) -> Denied.
11. Non-admin deleting a submission document -> Denied (`allow delete` requires `isAdmin()`).
12. Any user attempting to create or update `/admins/{uid}` to grant themselves admin role -> Denied (`allow write: if false`).
