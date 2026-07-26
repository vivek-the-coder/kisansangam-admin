# Firebase Authentication & RBAC — Admin Portal

Firebase project: **`kisansangam`** (shared with Android).  
Web app: **KisanSangam Admin Dev** (`1:645955631564:web:166ab8dda0110db5770569`).

Do **not** create a separate Firebase project for the admin website.

## Login flow

```text
Email/password or Google sign-in
  → Firebase ID token
  → POST /api/auth/session
  → verify ID token + custom claim role
  → upsert admins/{uid} profile (active check)
  → httpOnly session cookie
  → /dashboard
```

## Session cookie

| Setting | Value |
|---|---|
| Name | `__session` (override with `ADMIN_SESSION_COOKIE_NAME`) |
| httpOnly | `true` |
| secure | `true` in production |
| sameSite | `lax` |
| path | `/` |
| Max age | `ADMIN_SESSION_EXPIRES_HOURS` (default 10) |

## Custom claims (authorization source of truth)

```json
{
  "role": "soil_manager",
  "permissionsVersion": 1
}
```

Allowed roles:

`super_admin`, `admin`, `operations_manager`, `soil_manager`, `field_employee`, `finance_manager`, `support_agent`, `content_manager`, `viewer`

Legacy `admin: true` claim maps to role `admin`.

**Never trust** a client-writable Firestore `role` field for authorization. Firestore `admins/{uid}.role` is informational / audit only.

### Set a claim (trusted server / Cloud Functions only)

```ts
await admin.auth().setCustomUserClaims(uid, {
  role: "super_admin",
  permissionsVersion: 1,
});
```

## Shared helpers

| Helper | Use |
|---|---|
| `requireAdminSession()` | Any protected server page / action |
| `requireRole([...])` | Role allow-list |
| `requirePermission("soil.bookings.assign")` | Fine-grained checks |

## Route redirects

| State | Destination |
|---|---|
| No session | `/login` |
| Session without role / inactive profile | `/unauthorized` |
| Valid session on `/login` | `/dashboard` |
| Logout | clear cookie + client `signOut` → `/login` |

## `admins/{uid}` profile contract

```text
uid, fullName, email, role, department, employeeCode,
active, photoUrl, lastLoginAt, createdAt, updatedAt, schemaVersion
```

Created/updated on successful login. If `active === false`, session creation and verification fail.

## Preview mode

`ADMIN_UI_PREVIEW=true` bypasses auth for local UI work only.  
Forced **off** when `NODE_ENV=production`.

## Admin SDK credentials

Prefer:

1. `FIREBASE_ADMIN_CLIENT_EMAIL` + `FIREBASE_ADMIN_PRIVATE_KEY` in `.env.local`, or
2. Application Default Credentials (`GOOGLE_APPLICATION_CREDENTIALS` / `gcloud auth application-default login`)

Never commit a service-account JSON file.

## Emulators

Optional:

```env
NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099
NEXT_PUBLIC_FIREBASE_FIRESTORE_EMULATOR_HOST=127.0.0.1:8080
FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099
```
