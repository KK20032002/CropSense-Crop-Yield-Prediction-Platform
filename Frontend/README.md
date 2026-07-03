# CropSense — AI Crop Yield Prediction Platform

A production-styled Next.js (App Router) + TypeScript front end for a crop
yield prediction SaaS product. Ships a marketing landing page and a full
dashboard with a glassmorphic prediction tool that calls a FastAPI backend.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with a custom agricultural design system (chlorophyll
  green / harvest gold / terracotta tokens, glassmorphism utilities)
- **Framer Motion** for page-load and interaction animation
- **next-themes** for light/dark mode with system preference support
- **lucide-react** icons

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

- `/` — marketing landing page
- `/predict` — dashboard with the prediction tool
- `/predict/history` — UI-only prediction history table
- `/predict/settings` — UI-only settings panel

## Connecting the FastAPI backend

The app expects a backend running at `http://localhost:8000` exposing:

```
POST /predict
Content-Type: application/json

{
  "Area": "India",
  "Item": "Rice, paddy",
  "Year": 2024,
  "average_rain_fall_mm_per_year": 1083.5,
  "pesticides_tonnes": 3843.0,
  "avg_temp": 26.3
}
```

Response:

```json
{ "prediction": 12954.39 }
```

To point the frontend at a different backend (staging, production, a
different port), copy `.env.example` to `.env.local` and set:

```
NEXT_PUBLIC_API_BASE_URL=https://your-api-host
```

### Enable CORS on the FastAPI side

Browsers block cross-origin requests by default. Add CORS middleware to your
FastAPI app so `localhost:3000` (or your deployed frontend origin) is
allowed:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)
```

## Project structure

```
app/
  layout.tsx            Root layout, fonts, theme provider
  page.tsx               Landing page
  predict/
    layout.tsx            Dashboard shell (sidebar + topbar)
    page.tsx               Prediction tool
    history/page.tsx       UI-only history table
    settings/page.tsx      UI-only settings panel
components/
  landing/                Hero, features, how-it-works, footer, nav
  dashboard/              Sidebar, topbar, shell
  predict/                Prediction form, result readout, panel wiring
  ui/                     Combobox, number field, year slider
  theme-provider.tsx, theme-toggle.tsx
lib/
  api.ts                  Typed predictCrop() client + error handling
  constants.ts             Area/crop option lists
  use-count-up.ts           Animated readout counter hook
  utils.ts                  cn() class helper
```

## Notes

- The prediction form validates that Area and Item are selected before the
  submit button becomes active; other fields have sensible defaults.
- `lib/api.ts` is the single place that talks to the backend — swap the base
  URL or add auth headers there.
- All interactive elements have visible keyboard focus states, and motion is
  reduced automatically for users with `prefers-reduced-motion` set.
