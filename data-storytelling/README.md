# DataTales — AI Powered Data Storytelling

Frontend for the TU Dresden (Interactive Media Lab) curriculum project **"AI Powered Data Storytelling"**.

## Pages
- **Home** — project overview + key stats
- **Data Explorer** — interactive rankings, country trends, factor radar, GDP scatter (World Happiness Report 2015–2019, 782 observations)
- **Human Story** — human-authored data story with embedded interactive charts
- **AI Story** — live pipeline: general LLM generates → agentic LLM moderates emotional content, with full moderation log
- **Comparison** — side-by-side human vs AI, metrics table, pilot-rating radar
- **Evaluation** — user-study rating form (quality, readability, trust, engagement, emotional fit)
- **About** — goals, team responsibilities, task mapping, tech stack

## Run it
```bash
npm install
npm run dev      # development server
npm run build    # production build (output in dist/)
```

## Backend integration
The app works fully standalone (demo mode with mock LLM responses). To connect the real backend, create a `.env` file:

```
VITE_API_URL=http://localhost:8000
```

Expected endpoints (contract documented in `src/api.js`):

| Endpoint | Body | Response |
|---|---|---|
| `POST /api/story/generate` | `{ dataset }` | `{ story }` |
| `POST /api/story/moderate` | `{ story }` | `{ story, log: [{severity, before, after, note}] }` |
| `POST /api/evaluation` | `{ ratings, comment }` | `{ ok: true }` |

If a request fails or times out (4 s), the frontend automatically falls back to mock data and shows a "Demo mode" badge.

## Tech stack
React 19 · Vite · React Router (hash routing, works from any static host) · Recharts

## Data
Five World Happiness Report CSVs (2015–2019) were harmonised with pandas into `src/data/happiness.json`.
