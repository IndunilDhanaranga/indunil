# Indunil Dhanaranga Portfolio

A Next.js App Router portfolio built with React, TypeScript, and Tailwind CSS 4.

## Run locally

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Copy `.env.example` to `.env.local` if one does not exist. Set `ADMIN_PASSWORD` and a separate random `ADMIN_SESSION_SECRET` of at least 32 characters. Restart the dev server after changing environment values. `GEMINI_API_KEY` is only needed if you use the Gemini API.

Open [http://localhost:3000/admin](http://localhost:3000/admin) and sign in with `ADMIN_PASSWORD` to view, mark, reply to, delete, or export contact messages. New contact form submissions are stored in the private `data/messages.json` file, which is created on the first submission and excluded from Git.

JSON storage requires a single Node.js server with a writable, persistent project directory. Ephemeral or multi-instance serverless deployments cannot reliably retain this file between requests; use a host with persistent disk storage for this setup.

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the public HTTPS URL before deployment. Next.js uses it for the canonical URL, Open Graph metadata, `robots.txt`, and `sitemap.xml`.

The project screenshots supplied for Aryans.lk, ParcelRoute, Salon SaaS, IDKsolution, Ceylon Trails Lanka, Fochant Commerce Ops, Fochant CRM, Foyo Marketplace, and Nomadic Ventures are stored locally under `public/assets/images/`. Both supplied Aryans dashboard screenshots are included; the second appears in its project preview.

## Production

```bash
npm run build
npm start
```
