# Bees Needs

Urban beekeeping logistics calculator — plan site visits, calculate required gear from standardized playbooks, and generate daily truck-loading manifests.

Built as a Progressive Web App on **Cloudflare Workers**.

## Features

- **Site & Hive Registry** — Track urban apiary locations, access constraints, hive configurations, queen records, and weather forecasts
- **3D Hive Planner** — Interactive Three.js stack builder with frame details, interior inspection, smoker tool, and animated bees
- **Task Engine** — Pre-defined playbooks (Split Install, Mite Treatment, Honey Harvest, etc.) with variable inputs
- **Daily Manifest** — Consolidated truck-loading list plus per-site breakdowns with inventory shortage detection
- **Inspections & Treatments** — Record hive inspections, track treatments with due-date reminders
- **Harvest Tracking** — Log honey harvests by site with weight records
- **Analytics** — Visit frequency, site utilization, seasonal prompts, overdue treatment alerts
- **Route Optimization** — Generate optimized visit sequences with Google Maps directions links

## Development

```bash
npm install
npm run build             # Build Three.js hive planner chunk
npm run db:migrate:local  # Apply D1 migrations locally
npm run dev               # Local dev server at http://localhost:8787
npm test
npm run db:migrate:remote # Apply migrations to production D1
npm run deploy            # Builds client assets, then deploys Worker
```

## Hive Planner (Three.js)

The **Hive** tab provides an interactive 3D stack builder (lazy-loaded). Adjust brood boxes and supers visually, preview gear from the task engine, add visits to your day plan, and persist hive state to D1.

- Lazy-loaded from `/assets/hive-planner.js` (only fetched when Hive tab opens)
- 2D CSS fallback when WebGL is unavailable or reduced motion is preferred
- Click boxes to zoom in and inspect interior frames, comb health, and queen status
- Drag the **smoker** to repel and calm animated bees with realistic smoke
- 30+ segmented bees with 4 flight styles (orbit, hover-dart, wall-trace, spiral)
- Forager bees spawn from the hive entrance, circle, then fly away
- Frame-line details, entrance notch, and queen mark dots on hive boxes

## API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/playbooks` | GET | List task playbooks |
| `/api/sites` | GET | List registered sites |
| `/api/sites` | POST | Create a new site |
| `/api/sites/:siteId/hives/:index` | PUT | Update hive configuration |
| `/api/plan?date=YYYY-MM-DD` | GET | Get day plan (defaults to today) |
| `/api/plan?date=YYYY-MM-DD` | PUT | Save day plan |
| `/api/calculate` | POST | Calculate gear for a single task |
| `/api/manifest` | POST | Generate and save a daily manifest |
| `/api/manifests` | GET | List saved manifest history |
| `/api/manifests/:id` | GET | Get a specific manifest |
| `/api/analytics` | GET | Utilization, visits, harvest totals, overdue treatments |
| `/api/weather?siteId=…` | GET | Weather forecast for a site |
| `/api/inspections?siteId=…` | GET | List inspections for a site |
| `/api/inspections` | POST | Record a new inspection |
| `/api/inspections/:id` | GET | Get a specific inspection |
| `/api/treatments?siteId=…` | GET | List treatments for a site |
| `/api/treatments` | POST | Record a new treatment |
| `/api/treatments/due?siteId=…` | GET | List overdue/upcoming treatments |
| `/api/treatments/:id` | DELETE | Delete a treatment |
| `/api/harvests?siteId=…` | GET | List harvests for a site |
| `/api/harvests` | POST | Record a new harvest |
| `/api/inventory` | GET | List inventory items |
| `/api/inventory/:gearId` | PUT | Update inventory item |
| `/api/inventory/adjust` | POST | Adjust inventory quantity |
| `/api/attachments/:type/:parentId` | GET | List attachment metadata |
| `/api/attachments/:type/:parentId` | POST | Create an attachment |
| `/api/seasonal-prompts` | GET | Seasonal task suggestions |
| `/api/route-optimizer` | GET | Optimized visit order + Google Maps link |
