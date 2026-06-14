# Bees Needs

Urban beekeeping logistics calculator — plan site visits, calculate required gear, and generate daily truck-loading manifests.

## Quick start

```bash
npm install
npm run dev               # http://localhost:8787
npm test                  # 25 tests
npm run deploy            # Build + deploy to Cloudflare Workers
```

## What it does

- **Plan tab** — schedule site visits with task playbooks (Split Install, Mite Treatment, Honey Harvest, etc.), calculate gear per task, generate manifests
- **Hive tab** — 3D hive stack builder (Three.js) with animated bees, smoker tool, frame inspection, interior health visualization
- **Sites tab** — registry with weather forecasts, contact actions, hive mini-stacks, constraint icons
- **Manifest tab** — history with truck loading lists and per-site gear breakdowns
- **Analytics tab** — visit frequency, site utilization, seasonal prompts, harvest tracking

## Stack

TypeScript · Cloudflare Workers · D1 (SQLite) · Three.js · Vite · Vitest · Wrangler

## More

See [bees-needs/README.md](bees-needs/README.md) for the full API reference and development guide.
