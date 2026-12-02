# PlexAi — Landing page

Bilingual (FR / EN) marketing site for [PlexAi](https://www.plexai.ca), built with React + Vite.

- Smooth scrolling (Lenis), word-by-word headline reveals, scroll-in fades, count-up stats, animated ticker and a scroll-linked laptop + phone mockup.
- Language switch in the nav (FR / EN), remembered per visitor. Force a language with `?lang=en` or `?lang=fr`.
- Lead form instead of public pricing.

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. Import this repo in Vercel — it detects **Vite** automatically (build `npm run build`, output `dist`).
2. Add the environment variable **`VITE_LEAD_WEBHOOK_URL`** — the URL the lead form POSTs to (for example a GoHighLevel inbound webhook, Zapier or Make). Without it the form shows the thank-you message but the lead is **not sent anywhere**.
3. Deploy.

The form sends JSON: `name, email, phone, type, cities, message, language, source, submittedAt`.

## Editing content

All copy (French and English) is in `src/content.json`. Screenshots are in `public/images/fr` and `public/images/en`.
