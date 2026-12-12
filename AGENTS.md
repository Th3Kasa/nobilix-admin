# nobilix-admin: SUPERSEDED

Status: superseded by NOBILIX. Not maintained. Do not deploy, change, or add features here.

Where the work lives now: `C:/Users/basem/OneDrive/Documents/Projects/NOBILIX` (branch `main`, remote github.com/Th3Kasa/NOBILIX). NOBILIX has the newer version of every console area in this repo: sign-in with TOTP plus passkeys, players, leaderboard, purchases, analytics, exports, audit, settings, the public site, and the daily refresh cron.

One feature is missing from NOBILIX: push messaging (FCM campaigns, compose, history; `messaging/`, `src/lib/fcm.ts`, `src/lib/campaigns.ts`). NOBILIX removed it on purpose. Port it there before this repo is retired, if it is still needed.

Do not use this repo as a reference for auth, audit or Firebase code. NOBILIX has the newer versions.

Open question for the owner: is this repo still deployed on Vercel? If it is, it runs older Next.js and next-auth versions than NOBILIX. Check, and take it down first.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
