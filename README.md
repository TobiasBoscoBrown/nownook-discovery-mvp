# NowNook — Cultural Discovery (MVP)

> Discover the culture around you.

NowNook is a cultural discovery platform for the UK — a single place to find the
exhibitions, gigs, late openings, supper clubs, pop-ups, film screenings and
hidden corners worth your evening. This repository is a **front-end MVP demo** of
the consumer product and its operator-facing admin, built to validate the
product direction and core flows before wiring a production backend.

## What is in here

This is a polished, responsive single-page app demonstrating the full MVP shape:

- **Home / Landing** — branded editorial hero, value proposition, featured
  discoveries and category navigation.
- **Discover** — a responsive feed of cultural listings with live search,
  category filters, neighbourhood/city context, tags and one-tap saving.
- **Item detail** — full listing view (modal) with imagery, description, venue,
  timing, pricing, tags, save and share affordances.
- **Auth** — clean, accessible login and sign-up screens with social options
  (mocked — no credentials are sent anywhere).
- **Admin dashboard** — operator console with KPI stat cards, an engagement
  chart (Recharts), a managed listings table with status badges and edit/delete,
  and an "add listing" drawer.

## Stack

- **React 19 + TypeScript** (Vite)
- **Tailwind CSS 3** — small bespoke design system (palette + type scale in
  `tailwind.config.js`)
- **React Router** (HashRouter — deep links never 404 on static hosting)
- **lucide-react** for icons, **Recharts** for admin analytics
- Mock data layer in `src/data` standing in for the REST API / MongoDB models

In production the same components bind to a Node.js + Express API over MongoDB;
the data layer here mirrors the intended document shapes so the swap is clean.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to /dist
```

## Notes

- Auth, saving and admin mutations are stateful in-session only (no backend).
- Imagery uses deterministic placeholders for the demo.

---

Built as a product/engineering proof for **Nownook**.
