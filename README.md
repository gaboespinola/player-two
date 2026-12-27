# Player Two — Dad's Pregnancy Field Guide

An offline-first pregnancy tracker built for dads: weekly baby size comparisons using consoles, handhelds, retro gaming, and PC hardware (Weeks 4–40), plain-English weekly build logs, and a prenatal appointment roadmap with checkable questions and local visit notes.

## Features
- **Weeks 4–40 Tech & Gaming Spec Sheet:** Accurate weekly length (`CRL` through W19, full crown-to-heel length from W20+) and weight specs paired with 37 custom inline vector schematics.
- **Metric & Imperial Units:** Defaults to Metric (`cm` / `g` / `kg`) with a one-tap header toggle to Imperial (`in` / `oz` / `lb`).
- **Plain-English Briefs:** Baby's weekly build log, what mom is experiencing, and one practical dad move per week.
- **Prenatal Appointment Prep & Local Log:** Standard OB/midwife visit windows (W8–W40), what to expect, checkable questions to ask, custom questions, extra visit logging, heart rate BPM, and auto-saved local notes.
- **100% Offline PWA:** Zero backend infrastructure. All personal data persists in `localStorage` with JSON export/import backup, and the production build generates a precaching Service Worker (`/sw.js`) so the app opens reliably even without cell reception.
- **Adaptive Field-Guide Theme:** System default with Dark Slate Spec-Sheet and Warm Paper Field-Manual modes.

## Local Development

```bash
npm install
npm run dev
```

Build static production bundle (including `/sw.js`):

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Pages (Free, Custom Subdomain)

1. Open the **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select this repository.
3. Configure build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variables:** None required.
4. Click **Save and Deploy**.
5. Once deployed, open the Pages project → **Custom domains → Set up a custom domain**, and enter your subdomain (for example, `baby.yourdomain.com`). Cloudflare automatically creates the CNAME record and provisions HTTPS.
6. On iOS Safari or Android Chrome, open your subdomain and choose **Add to Home Screen** to install as an offline app.
