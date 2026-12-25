# HA Property — Deployment & Customization Guide

## 1. Replace Sample Content & Contact Information
Before going live, update the following placeholder files:
- **Phone, WhatsApp, Email & Address**: Edit `js/config.js` (`whatsappNumber`, `phoneDisplay`, `phoneHref`, `email`, `officeAddress`, `officeHours`).
- **Property Listings & Testimonials**: Edit `SEED_PROPERTIES` and `SEED_TESTIMONIALS` in `js/data.js` with verified live inventory, Karnataka RERA numbers, and real client reviews.

## 2. Deploy to Vercel
1. Extract the project archive and push to a GitHub/GitLab/Bitbucket repository (or deploy directly via Vercel CLI: `vercel --prod`).
2. Framework Preset: **Other** (Static HTML/CSS/JS + Node.js Serverless Functions in `/api`). Build Command: *(leave empty)*. Output Directory: `.` (root).

## 3. Configure Environment Variables (Admin Auth & Database)
In **Vercel Project Settings → Environment Variables**, add:
All three are REQUIRED. There are no defaults: if any is missing or too weak, admin login is disabled.
- `ADMIN_EMAIL`: Your administrator login email
- `ADMIN_PASSWORD`: At least 12 characters, unique, never reused
- `SESSION_SECRET`: Random string of 32+ characters (e.g. `openssl rand -base64 48`)
- **Upstash Redis / Vercel KV is REQUIRED** (Vercel Marketplace; sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`). Without it, enquiry forms return an error asking visitors to use WhatsApp, and admin edits are refused. Nothing is ever saved to temporary storage.
- Admin is at `/admin.html` (not linked from the public site). Login is limited to 5 failed attempts per 15 minutes per IP.
- Admin photo uploads are stored inside KV (JPEG, max about 180KB each, 8 per property). Move to Vercel Blob if you outgrow this.

## 4. Launch switch
The site currently shows sample homes, so `vercel.json` sends `X-Robots-Tag: noindex, nofollow` on every page. On launch day:
1. Set the real phone, WhatsApp, email and office in `js/config.js` and set `isSampleContact: false`.
2. Replace the sample homes with real ones, each with its RERA number or approval reference.
3. Remove the "Sample listing" notes from `index.html`, `properties.html` and `property.html`.
4. Delete the `X-Robots-Tag` entry under `"/(.*)"` in `vercel.json`. Keep the one for `/admin.html`.
