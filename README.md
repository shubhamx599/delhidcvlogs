# Danish Ansari — DELHI DC VLOGS (@dc_vlogss) Official Creator Hub

Full-stack Next.js website built for **Danish Ansari** (`DELHI DC VLOGS`, `@dc_vlogss`, `Danish Journey`), combining a brand sponsorship Media Kit, interactive Garage showcase, searchable bike/EV reviews, tracked affiliate storefront, Delhi-NCR workshop directory, and mobile `/links` hub.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To verify a production build locally:

```bash
npm run build
npm run start
```

## Key Routes

- `/` — Flagship creator home page, telemetry reach strip, Mission Rhino spotlight, garage preview, filtered reviews, and gear highlights.
- `/garage` — Detailed build specs (**Black Panther** Hero Xtreme 125R, **Rhino** Bajaj Dominar 400, **#Khushi / Cafe Racer** Splendors, Heritage builds) + interactive **Compare Bikes — Danish's Field Verdict** widget.
- `/reviews` — Searchable and brand/category-filterable archive with lazy-loaded YouTube embeds + Endurance Touring Expeditions log.
- `/gear` — Riding gear, camera setup, and bike mod parts storefront routed via tracked `/go/[slug]` links.
- `/partners` — Featured Delhi-NCR modification workshops & authorized dealerships (with Maps & phone links).
- `/collaborate` — Live multi-platform Media Kit, one-click **Print / Download 1-Page PDF Media Kit**, and functional Brand Inquiry Form (`POST /api/inquire`).
- `/links` — Mobile-first Linktree replacement for `@dc_vlogss` Instagram & Threads bios (tracks link clicks locally).
- `/go/[slug]` — Branded tracked link handler logging clicks in `.local-data/clicks.json`.

## Client Customization Checklist (Before Deploying Live)

1. **Swap Raw Photos in `public/images/`:** Replace the generated editorial bike/rider placeholders with Danish's actual raw high-resolution portraits and bike photos (same filenames or update references).
2. **Add Real Affiliate Tags (`src/data/links.ts`):** `wd40` already routes to Danish's verified active bio link (`bit.ly/WD40MPS420MAY26`). Replace the Amazon/Flipkart search URLs on gear items with Danish's active Amazon Associates / Flipkart / YouTube Shopping links.
3. **Optional Live YouTube Sync & Email Webhook (`.env.local`):**
   - `YOUTUBE_API_KEY=...` — Enables `/api/youtube-stats` live sync for `@DelhiDcVlogs`.
   - `INQUIRY_WEBHOOK_URL=...` — Forwards `/api/inquire` JSON payloads to Slack/Discord/Zapier/Make or an email automation webhook.
4. **Domain Setup:** Recommended domains: `delhidcvlogs.in`, `danishansari.in`, or `dcvlogss.com`.
