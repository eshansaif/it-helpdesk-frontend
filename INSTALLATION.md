# Installation Guide

## Prerequisites

- Node.js **v18.18+** (required by Next.js 15)
- The companion backend API running (Office IT Helpdesk & Asset Management
  API) — see that project's own installation guide.

## 1. Install dependencies

```bash
cd office-it-helpdesk-frontend
npm install
```

## 2. Configure environment variables

```bash
cp .env.example .env.local
```

| Variable                 | Description                                  | Example                          |
|----------------------------|-------------------------------------------------|-------------------------------------|
| `NEXT_PUBLIC_API_URL`        | Base URL of the backend REST API                  | `http://localhost:5000/api/v1`        |

> This must point at the **backend's** `/api/v1` base path. If your backend
> runs on a different host/port (e.g. deployed separately), update this
> value accordingly — no other code changes are needed.

## 3. Run the backend first

Make sure the backend is running and reachable at the URL above (see its own
README/INSTALLATION guide), and ideally seeded with demo data
(`npm run seed` in the backend project) so you have accounts to log in with.

## 4. Start the frontend

Development:

```bash
npm run dev
```

Visit `http://localhost:3000` — you'll be redirected to `/login`.

Production build:

```bash
npm run build
npm start
```

## 5. Log in

Use one of the seeded demo accounts (see the backend's README), for example:

- **Admin** — `admin@office.com` / `Password@123`
- **IT Support** — `support@office.com` / `Password@123`
- **Employee** — `carol@office.com` / `Password@123`

Try logging in as each role to see how the sidebar, dashboard, and available
actions change.

## CORS note

The backend must allow the frontend's origin. In the backend's `.env`, set:

```
CLIENT_URL=http://localhost:3000
```

(or your deployed frontend URL) so the backend's CORS + cookie settings
accept requests from this app.

## Optional: switch to Google Fonts (Inter)

This project ships with the OS-native system font stack so it builds
correctly in any environment without needing internet access at build time
(useful for CI, sandboxes, air-gapped builds, etc.). If you'd like to use
**Inter** via `next/font/google` instead:

1. In `src/app/layout.js`:
   ```js
   import { Inter } from 'next/font/google';
   const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
   // add className={inter.variable} to the <html> tag
   ```
2. In `tailwind.config.js`, change the `fontFamily.sans` array's first entry
   to `'var(--font-inter)'`.
3. Rebuild — Next.js will fetch and self-host the font at build time (this
   does require outbound network access to Google Fonts during `next build`).

## Troubleshooting

- **Stuck redirecting to `/login` in a loop** — check that
  `NEXT_PUBLIC_API_URL` is correct and the backend is reachable; open the
  browser console/network tab to see the actual failing request.
- **CORS errors in the browser console** — set `CLIENT_URL` in the backend's
  `.env` to match this app's exact origin (including port).
- **Login succeeds but every subsequent request 401s** — check
  `src/lib/axios.js`'s `TOKEN_COOKIE` name matches what's read in
  `src/middleware.js` (`helpdesk_token` by default) and that cookies aren't
  being blocked by browser privacy settings.
- **File attachments don't open from Ticket Details** — the ticket page
  builds the attachment URL by stripping `/api/v1` off `NEXT_PUBLIC_API_URL`
  and appending the stored path; confirm the backend serves `/uploads/...`
  as static files (it does, out of the box).
