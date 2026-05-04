# XGEN Academy — unified site

Single React app at `xgened.email` that replaces the old multi-subdomain setup
(`xgened.email` + `hub.xgened.email` + `qr.xgened.email` + `ase.xgened.email`)
and the two AI-builder backends (Supabase + custom Express/PocketBase).

## Stack
- **Frontend:** Vite + React 18 + Tailwind 3 + shadcn/ui (lifted from Hostinger
  Horizons export, surgically cleaned). Builds to a static `dist/` folder.
- **Backend:** PocketBase (single Go binary). Collections: `applications`,
  `contact_submissions`, `news`, `site_content`. Email notifications via
  PocketBase JS hooks in `pb_hooks/`.

Frontend talks to PocketBase through a thin Supabase-shaped facade
(`src/lib/customSupabaseClient.js`) so the original codebase's
`supabase.from(...)` call sites keep working with no rewrite.

## Local dev

```bash
# in one terminal — PocketBase
cd pocketbase-local
pocketbase serve --http=127.0.0.1:8090

# in another terminal — Vite
npm install
npm run dev
```

- Site: http://localhost:3000
- PocketBase admin UI: http://127.0.0.1:8090/_/
- Default superuser (dev only): `admin@xgened.email` / `DevAdmin123!`

The frontend's site `/admin-login` uses the same credentials.

## Routes
- `/` — homepage
- `/apply` — application form
- `/check-status` — applicant status lookup
- `/news` + `/news/:id` — news (admin-edited)
- `/store` + `/product/:id` + `/success` — merchandise
- `/qr` — flyer landing page (full-width video)
- `/ase` — coming-soon placeholder
- `/hub` + `/hub/subscription-plans` — recruiter portal
- `/admin-login` + `/admin-dashboard` — admin (4 tabs: applications, contact,
  news, site content)

## Editable from admin
Everything below is in the `site_content` PocketBase collection — change values
in the admin UI's "Site content" tab and refresh the public page:
- contact_email, contact_phone, contact_address (Footer)
- homepage_hero_title, homepage_hero_subtitle (HeroSection)
- qr_hero_title, qr_video_url (QrLandingPage)
- notifications_email (where form-submission alerts go)
- public_site_url (used in admin-dashboard links inside emails)
- email_accepted_subject / body, email_rejected_subject / body,
  email_reviewing_subject / body (applicant emails;
  `{first_name}` placeholder substituted at send)

## Email automation
- New application or contact form → email to `notifications_email`
- Admin changes application status → applicant gets email using the matching
  `email_<status>_*` template

In dev with no SMTP configured, PocketBase logs the email content. In prod,
configure SMTP from PocketBase admin UI (Settings → Mail).

## Deploying
See [DEPLOY.md](./DEPLOY.md).

## Project layout
```
src/
  pages/                 main public + admin pages
    hub/                 hub recruiter portal pages
  components/            shared components
    hub/                 hub-specific Header/Footer/etc
    ui/                  shadcn/ui components
  contexts/              AuthContext (admin), HubAuthContext, NewsContext
  hooks/                 useCart, useSiteContent, use-toast, use-mobile
  lib/                   customSupabaseClient (PB shim), admin (allowlist),
                         applicationUtils, utils
  api/                   SupabaseApplicationService, EcommerceApi, emailService
pocketbase-local/
  pb_data/               DB + auxiliary
  pb_hooks/notify.pb.js  email-on-record-event hooks
  bootstrap.mjs          idempotent: creates collections + seeds site_content
```

## Re-running the bootstrap
If you nuke `pb_data/` or want to re-seed missing rows after schema additions:

```bash
cd pocketbase-local && node bootstrap.mjs
```

The bootstrap is idempotent: existing collections/rows are preserved, only
labels/kinds are refreshed and missing rows are added.
