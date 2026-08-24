# Calibre Software Solutions — Website & Admin Panel

The marketing website for Calibre Software Solutions, plus an admin panel for
the enquiries it collects. React + Vite on the front, Express + MongoDB behind.

## Tech Stack

**Frontend**

- **[Vite](https://vite.dev/)** — build tool and dev server
- **[React 19](https://react.dev/)** + **TypeScript** — UI and type safety
- **[Tailwind CSS](https://tailwindcss.com/)** — utility-first styling with a custom brand theme
- **[react-router-dom](https://reactrouter.com/)** — client-side routing
- **[lucide-react](https://lucide.dev/)** — icon set
- **[framer-motion](https://motion.dev/)** — scroll and entrance animations

**Backend** ([server/](server/))

- **[Express 5](https://expressjs.com/)** + **TypeScript** — JSON API
- **[MongoDB](https://www.mongodb.com/)** + **[Mongoose](https://mongoosejs.com/)** — storage
- **[Zod](https://zod.dev/)** — request validation
- **JWT in an httpOnly cookie** + **bcrypt** — admin authentication
- **[PM2](https://pm2.keymetrics.io/)** — process management on the VPS

## Getting Started

The two halves run as separate processes. Start the API first:

```bash
cd server
npm install
cp .env.example .env      # set JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run seed:admin        # creates the single admin account
npm run dev               # http://127.0.0.1:4000
```

Then the site, in another terminal from the repo root:

```bash
npm install
npm run dev               # http://localhost:5173
```

Vite proxies `/api` to port 4000, so both halves share an origin in development
exactly as they do behind nginx in production — which is what lets the admin
session cookie behave identically in both.

The site needs a local MongoDB at `mongodb://127.0.0.1:27017/calibre`. Without
the API running the site still works: the contact form falls back to `mailto:`.

### Other scripts

```bash
npm run build     # type-check and build for production into dist/
npm run preview   # preview the production build locally
npm run lint      # run oxlint
```

## Deployment

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for a fresh-VPS walkthrough — Ubuntu,
MongoDB, PM2, nginx, TLS, backups. Redeploys after that are `./deploy.sh`.

## Project Structure

```
src/
├── admin/          # Admin panel — its own shell, routes, and API client
│   ├── components/ #   AdminLayout (sidebar), RequireAdmin, MessageDetail
│   ├── lib/        #   auth context, admin API calls, data hooks
│   └── pages/      #   AdminLogin, AdminMessages
├── components/     # Reusable UI building blocks (Button, ServiceCard, Toast, etc.)
├── data/           # Content as data — services, nav links, industry experience, Odoo info
├── layouts/        # Navbar, Footer, and the root Layout shell
├── lib/            # Framework-agnostic helpers (validation, API client)
├── pages/          # Route-level page components
├── sections/       # Page-specific composed sections (grouped by page)
└── types/          # Shared TypeScript types

server/             # Express + MongoDB API — see server/README.md
```

Content that repeats across the UI (services, nav links, Odoo modules, industry
experience, values) lives in `src/data/*.ts` and is mapped over by components —
update the data files to change copy without touching JSX. Company contact
details, the tagline, and the mission/vision statements all live in
`src/data/company.ts`; the combined years-of-experience figures shown on the
Home, About, and Odoo Partnership pages live in `src/data/experience.ts`.

## Pages

| Route                | Description                                                            |
| --------------------- | ------------------------------------------------------------------------ |
| `/`                   | Home — hero, combined industry experience, services, Odoo highlight, why-choose-us, CTA |
| `/about`              | Company story, mission & vision, combined industry experience, values, team |
| `/services`           | Full grid of service detail cards                                      |
| `/odoo-partnership`   | Flagship Odoo ERP page — modules, process, partnership pillars, industries |
| `/contact`            | Contact form (validated client- and server-side) with company info and map placeholder |
| `/admin/login`        | Admin sign-in                                                          |
| `/admin/messages`     | Contact form submissions — filter, search, read, archive, delete       |

## Admin panel

One account, seeded on the server with `npm run seed:admin`. The panel lives at
`/admin` in this same app but outside the marketing `Layout`, and is lazy-loaded
so visitors to the public site never download it.

Right now it does one thing: the message inbox. It is laid out to grow —
sections come from a `navItems` array in
[src/admin/components/AdminLayout.tsx](src/admin/components/AdminLayout.tsx), so
a new page is an entry there plus a `<Route>` in
[src/admin/AdminApp.tsx](src/admin/AdminApp.tsx). On the server side, everything
under `/api/admin` is authenticated by a single line, so a new admin router is
protected by where it is mounted (see [server/README.md](server/README.md)).

The route guard is a convenience only — the API independently rejects every
unauthenticated `/api/admin` request, which is what actually protects the data.

## Notes

- **The contact form posts to the API**, which stores the submission for the
  admin inbox; the fields clear only on a confirmed save. If the API cannot be
  reached the form falls back to the old `mailto:` handoff
  (`src/lib/buildMailtoUrl.ts`) so a backend outage never silently swallows an
  enquiry — in that case the fields stay filled, because the browser cannot
  report whether a mail client actually opened. Only a network-level failure
  triggers the fallback: a validation error or a rate limit is shown in the
  form, where the visitor can act on it.
- Contact submissions are rate-limited to 5 per 15 minutes per IP. Nothing
  emails you on a new message yet — the inbox is pull-only.
- The map on the Contact page is a styled placeholder (no external map
  provider or API key required).
- Tailwind's theme (in `tailwind.config.js`) defines the brand palette:
  navy (`navy-*`) as primary and gold/amber (`gold-*`) as accent.
