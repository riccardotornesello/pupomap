# PupoMap Gallipoli 🎆

A map of the **New Year's Eve "pupi" of Gallipoli**: the papier-mâché and rag figures built
in the town's neighborhoods and burned at midnight to say goodbye to the old year. For every
pupo the site shows its name, description, author, address and photo. It includes a protected
admin panel and the legal pages (privacy policy, cookie policy, terms, legal notice).

The code and documentation are in English; the user interface is in Italian.

## Stack

| What           | Choice                                                       | Why                                                    |
| -------------- | ------------------------------------------------------------ | ------------------------------------------------------ |
| Framework      | Next.js 16 (App Router, **Cache Components / PPR**)          | As much prerendering as possible                       |
| Database       | PostgreSQL + Drizzle ORM                                     | Neon (free plan) on Vercel, Postgres in Docker locally |
| Authentication | Better Auth (email + password, roles)                        | Ready for end users who will vote                      |
| Map            | MapLibre GL JS + OpenFreeMap tiles                           | Free, no API key, commercial use allowed               |
| Images         | Uploaded by admins, resized with `sharp`, stored in Postgres | No external storage; EXIF/GPS stripped                 |
| Styling        | Tailwind CSS 4, self-hosted fonts (Baloo 2, Nunito)          | Visitors' browsers never contact Google                |

## How prerendering works

- Home page, pupo pages (`/pupi/[slug]`), legal pages and sitemap are **static pages**
  generated at build time.
- Data is read with `"use cache"` + `cacheTag("pupi")` and the `max` lifetime.
- When an admin saves, publishes, hides or deletes a pupo, `updateTag("pupi")` regenerates the
  pages: visitors see the update immediately, still served as static pages.
- Pupi added after the build get their page generated on the first visit, then cached.
- Images (`/img/<id>`) have immutable URLs and are cached by the CDN for a year.
- Only the admin panel is dynamic (it reads the session).

## Local development

Requirements: Node 24, pnpm, a Postgres database (the easiest is the one in the compose file).

```bash
pnpm install
cp .env.example .env.local          # then set BETTER_AUTH_SECRET (openssl rand -base64 32)
docker compose up -d db             # database only
pnpm db:migrate
pnpm admin:create you@example.com "a-long-password" "Your name"
pnpm dev
```

Open http://localhost:3000 and the admin panel at http://localhost:3000/admin.

## Docker Compose (everything local)

```bash
cp .env.example .env                # set at least BETTER_AUTH_SECRET
docker compose up --build -d
docker compose run --rm migrate pnpm admin:create you@example.com "a-long-password" "Your name"
```

The compose file starts Postgres, applies the migrations (`migrate` service) and then serves
the site on http://localhost:3000. The database is not reachable during `docker build`, so the
build runs with `SKIP_BUILD_DATA=1`: static parts are prerendered, data-driven parts are
rendered on the first request and then cached (and invalidated from the admin panel, as on
Vercel).

## Deploying to Vercel (free Hobby plan) + Neon (free)

1. Import the repository into Vercel.
2. Under **Storage → Marketplace**, add **Neon** (Free plan) and connect it to the project.
   Pick the **Frankfurt (eu-central-1)** region so the data stays in the EU.
   Neon sets `DATABASE_URL` automatically (pooled connection).
3. Under **Settings → Environment Variables**, add:
   - `BETTER_AUTH_SECRET` → `openssl rand -base64 32`
   - `BETTER_AUTH_URL` and `NEXT_PUBLIC_SITE_URL` → the public URL, e.g. `https://pupomap.vercel.app`
   - `NEXT_PUBLIC_OWNER_NAME`, `NEXT_PUBLIC_OWNER_ADDRESS`, `NEXT_PUBLIC_OWNER_EMAIL`,
     `NEXT_PUBLIC_OWNER_VAT` (optional) → data controller details for the privacy policy and
     legal notice.
4. Deploy. The build command (`vercel.json`) applies the migrations and then runs the build.
   Functions run in Frankfurt (`regions: ["fra1"]`), close to the database.
5. Create the admin from your machine using the Neon connection string:

   ```bash
   DATABASE_URL="postgres://...neon.tech/..." pnpm admin:create you@example.com "a-long-password" "Name"
   ```

Free-plan limits to keep in mind: Vercel accepts requests up to 4.5 MB (photos are resized in
the browser before upload), and Neon offers 0.5 GB of storage: with ~200 KB WebP photos that is
enough for thousands of pupi.

## Useful scripts

| Command                                         | Description                                                |
| ----------------------------------------------- | ---------------------------------------------------------- |
| `pnpm dev`                                      | Development server                                         |
| `pnpm build` / `pnpm start`                     | Production build and server                                |
| `pnpm db:generate`                              | Generates a new migration after editing `lib/db/schema.ts` |
| `pnpm db:migrate`                               | Applies the migrations                                     |
| `pnpm db:studio`                                | Web UI for the database                                    |
| `pnpm admin:create <email> <password> "<name>"` | Creates an admin or resets their password                  |

`pnpm dev` and `pnpm build` first copy the MapLibre web worker into `public/`
(`scripts/copy-maplibre-worker.mjs`), because MapLibre 6 loads it from a separate file that
the Next bundler does not emit.

## GDPR, cookies and legal pages: what is left for you

The site is designed so that no consent banner is needed (Italian Data Protection Authority
cookie guidelines, 10 June 2021):

- **technical tools only**: the session cookie exists only for users who sign in as admin;
  the cookie policy is linked from the footer of every page;
- **no analytics, no social plugins, self-hosted fonts**;
- the map downloads tiles from OpenFreeMap (no cookies), which the privacy policy discloses;
- geolocation stays in the visitor's browser;
- EXIF metadata (GPS location, device) is stripped from photos;
- security headers, hashed passwords, login rate limiting (5 attempts per minute).

Before going live:

1. Fill in the data controller details (`NEXT_PUBLIC_OWNER_*` variables) and update
   `legalUpdated` in `lib/site.ts` whenever you change the legal texts.
2. Have the privacy policy, cookie policy and terms reviewed by a professional: the texts are a
   reasonable starting point, not legal advice.
3. Accept the data processing agreements (DPAs) of Vercel and Neon from their dashboards.
4. Get the authors' consent before publishing their names and photos; do not publish photos of
   recognizable people (especially minors) without permission.
5. If you later add non-anonymous analytics or third-party embeds (YouTube, Instagram…), you
   will need a proper consent banner with a "Reject" button.

## Voting for the favorite pupo (future)

Authentication is already in place: the `user` table has a `role` column (`admin` / `user`).
To enable voting:

1. In `lib/auth.ts` set `disableSignUp: false` (preferably with email verification, or sign-in
   via magic link / Google).
2. Add a `vote (user_id, pupo_id, year)` table with a unique constraint on `(user_id, year)`.
3. Add acceptance of the terms/contest rules at sign-up and update the privacy policy and terms.
4. Show the vote counts in a separate component inside `<Suspense>`, so the rest of the page
   stays static.

## Project structure

```
app/
  (site)/            public site: home with map, /pupi/[slug], legal pages
  admin/             admin panel (login, list, new, edit) + server actions
  api/auth/          Better Auth endpoints
  img/[id]/          images served from the database
components/          map, cards, header/footer, admin form
lib/                 db (Drizzle schema), auth, cached queries, images
drizzle/             SQL migrations
scripts/             migrate, admin:create, MapLibre worker copy
```

Public URLs (`/pupi/...`, `/privacy`, `/cookie`, `/termini`, `/note-legali`,
`/admin/pupi/nuovo`) stay in Italian because they are part of the user interface. "Pupo"
(plural "pupi") is kept as a domain term.

## Map data licenses

Data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors (ODbL), tiles by
[OpenFreeMap](https://openfreemap.org) / © OpenMapTiles. Attribution is shown in the bottom
right corner of the map.
