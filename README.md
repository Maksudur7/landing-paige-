# WillCookPalmSprings.com

Editorial real estate platform and verified public-record archive for **Will Cook Group — Equity Union Real Estate** (Palm Springs & Coachella Valley, CA DRE #01879277), built with **Next.js 16** and **Payload CMS 3**.

## Local Development

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   - You can put your **Neon PostgreSQL** `DATABASE_URL` in `.env`, or keep `file:./palm-springs-dispatch.db` for local offline SQLite development.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```
4. Open:
   - Public site: `http://localhost:3000`
   - CMS Admin: `http://localhost:3000/admin`

## Scripts

- `npm run dev` — Start Next.js dev server
- `npm run build` — Build production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run test:int` — Run Vitest integration tests (isolated temp DB & media directories)
- `npm run test:e2e` — Run Playwright E2E tests (port `3100`)

## Deploying to Vercel with Neon DB + Vercel Blob + Custom Domain

1. **Neon PostgreSQL Database:**
   - Create a project on [Neon](https://neon.tech/) (or connect **Neon** directly from the Vercel Marketplace Integration).
   - Ensure `DATABASE_URL` (pooled connection string `postgresql://...?sslmode=require`) is set in Vercel Environment Variables.
   - Production PostgreSQL migrations (`src/migrations/postgres`) run automatically on first connect, and initial posts, categories, evidence, SEO settings, and media assets are auto-seeded when `PAYLOAD_SKIP_SEED` is not `'true'`.
2. **Vercel Blob Storage (Media & Documents):**
   - In your Vercel project, go to **Storage → Create → Blob** to attach a Blob store (automatically sets `BLOB_READ_WRITE_TOKEN`).
3. **Environment Variables on Vercel:**
   - `DATABASE_URL` = `postgresql://...` *(auto-set if using Vercel Neon integration)*
   - `PAYLOAD_SECRET` = `<strong-random-32+-char-secret>`
   - `BLOB_READ_WRITE_TOKEN` = `<auto-set-by-vercel-blob>`
   - `NEXT_PUBLIC_SITE_URL` = `https://www.willcookpalmsprings.com`
   - `PAYLOAD_SKIP_SEED` = `false` on first deploy, then set to `true` after initial seed + admin creation
4. **First Boot & Custom Domain:**
   - Visit `/admin` after the first deploy to create your Admin User, then update business email & phone under **Globals → Site Settings**.
   - In Vercel **Settings → Domains**, add `willcookpalmsprings.com` and `www.willcookpalmsprings.com` and point your domain registrar's DNS records to Vercel.
"# landing-paige-" 
