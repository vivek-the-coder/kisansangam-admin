# KisanSangam Admin Portal

Next.js App Router admin portal for Firebase project **`kisansangam`**
(same backend as the Android app). Web app: **KisanSangam Admin Dev**.

Repository: [vivek-the-coder/kisansangam-admin](https://github.com/vivek-the-coder/kisansangam-admin)

## Local setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login).

Fill `.env.local` with the web SDK config and Admin SDK credentials
(see `docs/AUTH_AND_RBAC.md`).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run test` | Auth / RBAC unit tests |

## Deploy on Vercel

1. Push this repo to GitHub (`vivek-the-coder/kisansangam-admin`).
2. In [Vercel](https://vercel.com): **Add New Project** → Import this repo (sign in with GitHub as needed).
3. Framework: **Next.js** (auto-detected). **Root Directory:** `.` (repo root — this folder is the app).
4. Add **Environment Variables** (Production + Preview) from `.env.example`:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
   - `FIREBASE_ADMIN_PROJECT_ID`
   - `FIREBASE_ADMIN_CLIENT_EMAIL`
   - `FIREBASE_ADMIN_PRIVATE_KEY` — paste the full private key; use `\n` for newlines if Vercel stores it as one line
   - `ADMIN_SESSION_COOKIE_NAME` (e.g. `__session`)
   - `ADMIN_SESSION_EXPIRES_HOURS` (e.g. `10`)
   - Do **not** set `ADMIN_UI_PREVIEW=true` on Production (preview is forced off in production builds).
5. Deploy. After go-live, grant admin custom claims on a user before login works.
6. In Firebase Console → Authentication → Settings → **Authorized domains**, add your Vercel domain (e.g. `kisansangam-admin.vercel.app`).

## Auth

- Google sign-in + email/password
- Server session cookies via `/api/auth/session`
- Custom-claim RBAC (`requireAdminSession`, `requireRole`, `requirePermission`)
- Preview bypass: `ADMIN_UI_PREVIEW=true` (**non-production only**)

Grant an admin role with the Admin SDK before real login works:

```ts
await admin.auth().setCustomUserClaims(uid, {
  role: "super_admin",
  permissionsVersion: 1,
});
```
