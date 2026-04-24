# Deploying to Vercel

Two paths: **Dashboard import** (recommended — takes ~3 minutes) or **CLI**.

## Before you start

You need:

- A **Vercel account** (free plan is fine for this site)
- The GitHub repo connected to Vercel (via the Vercel GitHub App)
- A **Postgres database URL** — Railway, Neon, Supabase, or Vercel Postgres all work. *Optional for the first deploy*; without it, the lead form silently logs to Vercel function logs and returns success.

## Path A — Dashboard import (recommended)

1. Go to **https://vercel.com/new**.
2. Under **Import Git Repository**, pick `ramchandragada/Aspera-Books-OS-of-eCommerce`.
3. When the project-config screen appears:
   - **Framework preset:** Next.js (auto-detected)
   - **Root directory:** leave as `./`
   - **Build command:** leave default (`next build`) — `postinstall` will run `prisma generate` automatically
   - **Install command:** leave default (`npm install`)
   - **Output directory:** leave default (`.next`)
4. Expand **Environment Variables** and add *at minimum*:

   | Name | Value | Notes |
   |---|---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://vkyc.co` | or the Vercel preview URL until DNS is pointed |
   | `NEXT_PUBLIC_PHONE` | `+919860114104` | already defaulted in code, only override if it changes |
   | `NEXT_PUBLIC_WHATSAPP` | `919860114104` | same |
   | `NEXT_PUBLIC_EMAIL` | `hello@vkyc.co` | |

   **Optional but recommended:**

   | Name | Value |
   |---|---|
   | `DATABASE_URL` | Postgres connection string (Railway/Neon/Supabase). Lead form writes to it if set. |
   | `HUBSPOT_API_TOKEN` | If you have HubSpot and want leads piped there. |
   | `NEXT_PUBLIC_POSTHOG_KEY` + `NEXT_PUBLIC_POSTHOG_HOST` | To turn on analytics. |
   | `NEXT_PUBLIC_GA4_ID` + `NEXT_PUBLIC_GTM_ID` | GA4 via GTM. |

   Set each var to **Production, Preview, and Development** (the default in the Vercel dashboard).

5. Click **Deploy**. First build takes ~90 seconds. You should see:
   - `✓ Compiled successfully`
   - `✓ Generating static pages (23/23)`
   - `Deployment Ready`
6. Visit the URL Vercel gives you. Verify:
   - Homepage loads, Tailwind styles apply, fonts render.
   - `/pricing` calculator responds to slider input.
   - `/resources/gst-suspended-what-to-do` renders the blog post.
   - `/sitemap.xml` shows all 10 + 3 URLs.

7. **Attach the vkyc.co domain.**
   - Project → Settings → Domains → Add → enter `vkyc.co`.
   - Vercel will show you DNS records to add at your registrar. Two options:
     - **Apex + www (recommended):** add an `A` record on `vkyc.co` pointing
       to `76.76.21.21`, and a `CNAME` on `www.vkyc.co` pointing to
       `cname.vercel-dns.com`. Mark the apex as the primary; Vercel auto-redirects
       `www` to it.
     - **Nameserver delegation:** change nameservers to Vercel's — simplest,
       but Vercel then controls all DNS for the domain.
   - Wait for DNS to propagate (usually under 10 minutes; TTL depends on registrar).
   - Vercel provisions a Let's Encrypt cert automatically.
   - In **Project → Settings → Environment Variables**, update `NEXT_PUBLIC_SITE_URL`
     to `https://vkyc.co`. Redeploy from the **Deployments** tab (three-dot menu
     on the latest deployment → Redeploy) so the new env var is baked into static
     pages (sitemap, canonicals, OG).

## Path B — Vercel CLI

```bash
npm i -g vercel
vercel login
cd Aspera-Books-OS-of-eCommerce
vercel                  # first run — answers: existing project? no, scope? <you>,
                        # project name? gstco-books, directory? ./, modify settings? no
vercel --prod           # promote the latest preview to production
```

Add env vars from the CLI:

```bash
vercel env add NEXT_PUBLIC_SITE_URL production
vercel env add DATABASE_URL production
# repeat for preview + development scopes as needed
```

Then redeploy:

```bash
vercel --prod
```

## Database setup (if you want leads persisted)

The repo includes a Prisma schema (`prisma/schema.prisma`) with `Lead` and `Payment` tables.
After your database is provisioned and `DATABASE_URL` is set in Vercel:

```bash
# locally, against the production DB:
DATABASE_URL="<prod-url>" npx prisma migrate deploy
```

That creates the tables. On subsequent schema changes, add a new migration locally
(`npx prisma migrate dev --name <name>`) and re-run `migrate deploy` against prod.

## Preview deploys

Once connected to GitHub, every push to any non-main branch gets a preview URL
posted on the commit / PR. Preview deploys use the same env vars as Production
unless you scope them specifically to "Preview" only. Useful: scope `DATABASE_URL`
to Production only, and set a separate preview DB to keep test leads out of prod.

## Gotchas we've already handled

- `postinstall` runs `prisma generate` — without this, the Prisma client isn't
  generated during Vercel builds. This is the most common Prisma-on-Vercel failure.
- `lib/db.ts` uses a global singleton so hot-reloads in dev don't leak connections.
- `submitLead` guards on `!process.env.DATABASE_URL` — without a DB, the form
  logs and returns success rather than 500-ing.
- `vercel.json` pins functions to `bom1` (Mumbai) for lower latency to your audience.
- OG image and icon are generated on the edge runtime — already flagged in the build.

## Smoke test after deploy

Run these against the production URL:

```bash
curl -I https://<your-url>                                 # expect 200
curl -I https://<your-url>/pricing                         # expect 200
curl -I https://<your-url>/rescue                          # expect 200
curl https://<your-url>/robots.txt                         # expect sitemap reference
curl https://<your-url>/sitemap.xml | head -20             # expect URLs listed
```

Then submit the lead form end-to-end and verify:

1. The thank-you state renders with a WhatsApp deep link.
2. A row appears in the `Lead` table (if `DATABASE_URL` is set).
3. Vercel function logs show no errors.
