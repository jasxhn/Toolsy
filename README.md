# Toolsy

Toolsy is a beginner-friendly full-stack toolbox with 30 browser-based tools across seven categories, a React/Vite frontend, and a small Express API. The tools work without an account or a running backend; the frontend uses local data as a fallback.

## Run locally

Use Node.js 18 or newer.

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
npm run dev
```

The frontend is served at [http://localhost:5173](http://localhost:5173). The API runs at [http://localhost:5000](http://localhost:5000). To run only one side, use `npm run dev --prefix frontend` or `npm run dev --prefix backend`.

For a production frontend bundle, run `npm run build`.

## API

- `GET /api/health` — API status.
- `GET /api/tools` — tool catalogue.
- `GET /api/facts` — 51 locally maintained facts.
- `GET /api/currency-rates` — demonstration exchange rates with an explicit non-live disclaimer.

The frontend reads the tool catalogue, facts, and demonstration rates from the local API when available. It falls back to local browser data when the API is offline.

## Project layout

- `frontend/src/pages` — home, catalogue, facts, and tool routes.
- `frontend/src/tools` — calculator, converter, text, developer, data, and electrical tool modules.
- `frontend/src/components` — shared navigation, cards, and UI components.
- `frontend/src/utils/storage.js` — reusable localStorage access.
- `backend` — Express server and in-memory JavaScript data.

Favourites, recent tools, and display preferences are stored in the browser's localStorage. No login or registration is required. Currency values are illustrative local rates, not live financial data.
