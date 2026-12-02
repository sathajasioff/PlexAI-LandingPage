# PlexAi — Landing page

Bilingual (FR / EN) marketing site for [PlexAi](https://www.plexai.ca), built with React + Vite.

- Smooth scrolling (Lenis), word-by-word headline reveals, scroll-in fades, count-up stats, animated ticker and a scroll-linked laptop + phone mockup.
- Language switch in the nav (FR / EN), remembered per visitor. Force a language with `?lang=en` or `?lang=fr`.
- GoHighLevel lead form instead of public pricing.

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. Import this repo in Vercel — it detects **Vite** automatically (build `npm run build`, output `dist`).
2. Deploy, then add your domain (plexai.ca) under Project → Settings → Domains.

## Lead form

The "Get access" section embeds the GoHighLevel form **PlexAI Lead Form** (`sMFqc4kJ7J3sgqO4H1MO`) from links.leadgenprime.com. To swap it, change `GHL_FORM_ID` in `src/App.jsx`. Leads land directly in GoHighLevel.

## Editing content

All copy (French and English) is in `src/content.json`. Screenshots are in `public/images/fr` and `public/images/en`.
