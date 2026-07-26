# KisanSangam Admin Portal

Next.js App Router admin portal for Firebase project **`kisansangam`**.

## Local setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login).

Fill `.env.local` from `.env.example` (Firebase web + Admin SDK).  
`ADMIN_UI_PREVIEW` is **forced off in production** — use real Firebase auth on Vercel.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run test` | Auth / RBAC unit tests |

## Deploy on Vercel

1. Push this repo to GitHub (`vivek-the-coder/kisansangam-admin`).
2. In [Vercel](https://vercel.com): **Add New Project** → Import this repo.
3. Framework: **Next.js** (auto-detected). Root Directory: `.` (repo root).
4. Add Environment Variables (Production + Preview) from `.env.example`:
   - `NEXT_PUBLIC_FIREBASE_*` (client)
   - `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, `FIREBASE_ADMIN_PRIVATE_KEY`
     - For `FIREBASE_ADMIN_PRIVATE_KEY`, paste the full key including `\n` escapes or real newlines as Vercel allows.
   - Session: `ADMIN_SESSION_COOKIE_NAME`, `ADMIN_SESSION_EXPIRES_HOURS`
   - Do **not** set `ADMIN_UI_PREVIEW=true` on Production.
5. Deploy. After go-live, grant admin custom claims on a user before login works.

## Auth

- Google sign-in + email/password
- Server session cookies via `/api/auth/session`
- Custom-claim RBAC

```ts
await admin.auth().setCustomUserClaims(uid, {
  role: "super_admin",
  permissionsVersion: 1,
});
```
