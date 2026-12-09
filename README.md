# HA Analytics + Ask Harshad AI

Merge these files into the existing React + Vite repository (`E:\harshadahire-05`). Do not replace your entire repository. Keep existing LabShell, Projects, Navbar, Footer, Certifications, styles and assets.

## Files
- New: `src/components/HAExtras.jsx`, `HAAnalytics.jsx`, `HAExtras.css`, `server/ha-core.mjs`, `server/ha-profile.mjs`, `api/ha-analytics.js`.
- Replace: `api/lab-ask.js` (shared backend for the floating assistant and the previous HA-Shell `ask` command), `src/App.jsx` (based on your earlier certifications routing), `src/main.jsx` (keeps Vercel Analytics on public pages, skips private admin).
- Merge `vercel.json` rewrites and header with your current configuration if it has additional settings; preserve all existing API routes. The included version is based on your earlier two-route configuration. If you customized App/main, merge the new imports and route instead of discarding your changes.
- `.env.example` lists names only. No real secrets are included. Do not commit any actual .env file or put secrets in frontend code. No new npm packages are needed if `@vercel/analytics` is already installed; otherwise run `npm install @vercel/analytics`.

## Set up Upstash Redis
Create a Redis database at https://console.upstash.com/ or reuse the database configured for HA-Shell. Copy the REST URL and REST TOKEN (not a read-only token). In Vercel project Settings > Environment Variables, set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Names match the previous Lab upgrade. Database commands and limits depend on your plan; review quotas and billing. The analytics dashboard reads only its own namespaced event keys.

## Set up admin authentication
Run this command twice in your VS Code terminal to generate two independent strong random values:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

In Vercel, save the first value as `HA_ADMIN_PASSWORD` and the second as `HA_SESSION_SECRET`. Store the password privately in your password manager. These are server-only values. Admin login uses a signed, HttpOnly, SameSite=Strict cookie, Secure on deployment, valid for eight hours. The data endpoint checks it on every request. Login is globally limited to 15 attempts per 10 minutes; rotating the session secret invalidates old cookies. Sign-out clears the browser cookie, not copies of a previously issued token. Use HTTPS. This single-owner password implementation is not a full identity provider; add managed authentication/MFA if you need multi-user access or higher assurance. No admin link is exposed in the navbar or footer; obscurity is not the security boundary.

## Enable Ask Harshad AI
Get a Gemini API key from https://aistudio.google.com/apikey. Use your existing key if already configured. Set server-side `GEMINI_API_KEY` and `GEMINI_MODEL` to a model ID actually available to your account (see AI Studio). No specific model availability is assumed. Both the chat button and existing Lab `ask` share the existing daily 30-call UTC budget. Failed upstream calls can consume the budget. Review provider usage and terms; the app is not a guarantee against charges or abuse. Never put private résumé content, secrets, or unpublished information in `server/ha-profile.mjs`. Only public facts are sent to Gemini, along with the visitor's question and previous turn. Answers may be inaccurate. Edit the public profile when your projects change. The assistant won't run shell commands or fetch arbitrary URLs.

## Test and deploy
Run `npm run build` for the front-end build. `npm run dev` previews the interface, but Vite alone does not run Vercel serverless APIs. Test real APIs using `npx vercel dev` (log in/link your project if prompted) or deploy to Vercel. Configure environment variables for the target environment. Redeploy after adding/changing variables.

```sh
git add .
git status
git commit -m "Add private HA Analytics and Ask Harshad AI"
git push origin main
```
Check no secrets are staged. Once deployment is Ready, visit:
- https://harshadahire.vercel.app/ — privacy banner and AI button above WhatsApp.
- https://harshadahire.vercel.app/lab — existing terminal and shared AI service.
- https://harshadahire.vercel.app/certifications — existing certificates.
- https://harshadahire.vercel.app/admin/analytics — private dashboard, sign in with HA_ADMIN_PASSWORD.

Test by allowing optional analytics on a public page, clicking a project card action, opening certifications, then refreshing the admin dashboard. Decline or withdraw through Privacy preferences to stop custom logging; browser DNT/GPC is honored. Test admin API without a cookie (must return 401), invalid password, logout, and AI questions including unknown information. Never publish the administrator password. Existing Vercel Analytics remains a separate service and may count visits that decline custom analytics. No old Vercel analytics events are imported.

## What analytics means
- Events record server receipt time in UTC, displayed in IST, approximate city/country from Vercel headers, coarse device category, classified referrer and selected project/contact/certificate clicks. No raw IP, full user agent, free-text URL, or real name is stored in this app's event records. Hosting/provider logs may have separate policies. Session IDs are generated randomly per browser tab, not people or cross-device identifiers. Reloads count as additional page views. Clicks indicate intent, not completed downloads, messages, or actions on external sites.
- Today/last 7 IST days, recent activity in previous 5 minutes (not true online presence), export CSV; records expire approximately 30 days after last event of that day. 1,000 stored events/day and 60/day/tab-session; caps, consent, blockers and automated traffic can make data incomplete or inaccurate. Public event ingestion cannot prove visits are real, and repeated requests still consume provider resources. Check provider quotas and add Vercel WAF/rate limits if traffic or abuse increases. No visitor identity, historical import, dwell-time tracking, or live heartbeat is implemented. Custom tracking covers the three known public routes, not scroll anchors as page views; project clicks are detected using the current pt-card markup.
- CSV export is private and contains session identifiers and coarse location; handle it carefully. Withdrawal stops future custom logging, existing records expire; if you need data deletion requests, establish a process. Publish/update your privacy notice for actual analytics providers, retention and user rights applicable to your site.

## Verification performed
The package includes an offline smoke test of data validation, IST dates, signed cookie checks, endpoint authorization, and mocked Redis/Gemini requests. JSX parsing is checked separately. This is not a full Vercel deployment, live Upstash/Gemini integration test, security audit, or full browser integration test.
