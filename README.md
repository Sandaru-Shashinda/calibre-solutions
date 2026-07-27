# Calibre Software Solutions — Marketing Website

A production-quality, frontend-only marketing website for Calibre Software
Solutions, built with React, TypeScript, Vite, and Tailwind CSS.

## Tech Stack

- **[Vite](https://vite.dev/)** — build tool and dev server
- **[React 19](https://react.dev/)** + **TypeScript** — UI and type safety
- **[Tailwind CSS](https://tailwindcss.com/)** — utility-first styling with a custom brand theme
- **[react-router-dom](https://reactrouter.com/)** — client-side routing
- **[lucide-react](https://lucide.dev/)** — icon set
- **[framer-motion](https://motion.dev/)** — scroll and entrance animations

## Getting Started

```bash
npm install
npm run dev
```

The site will be available at `http://localhost:5173`.

### Other scripts

```bash
npm run build     # type-check and build for production into dist/
npm run preview   # preview the production build locally
npm run lint       # run oxlint
```

## Project Structure

```
src/
├── components/     # Reusable UI building blocks (Button, ServiceCard, Toast, etc.)
├── data/           # Content as data — services, nav links, industry experience, Odoo info
├── layouts/        # Navbar, Footer, and the root Layout shell
├── lib/            # Framework-agnostic helpers (e.g. contact form validation)
├── pages/          # Route-level page components
├── sections/       # Page-specific composed sections (grouped by page)
└── types/          # Shared TypeScript types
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
| `/contact`            | Contact form (client-side validated) with company info and map placeholder |

## Notes

- This is a **frontend-only** build. The contact form has no backend —
  submissions are validated client-side, logged to the console, and
  confirmed to the user via an in-page toast notification.
- The map on the Contact page is a styled placeholder (no external map
  provider or API key required).
- Tailwind's theme (in `tailwind.config.js`) defines the brand palette:
  navy (`navy-*`) as primary and gold/amber (`gold-*`) as accent.
