# Toolsy

**A practical toolbox for everyday work—30 browser-based tools for calculations, conversions, text processing, developer workflows, data exploration, and electrical and IoT estimates.**

Toolsy is a React application with an optional Express API. Browse and search the tool catalogue, save favourites, pick up recently used tools, and explore a collection of quick facts. No account is required, and tool calculations run in your browser.

## Features

- **30 tools across seven categories**, from everyday calculators to electrical and IoT estimates.
- **Search and browse** by tool name, description, or category. Press `/` on the home page to focus search.
- **Favourites, recent tools, and category preference** saved in your browser's `localStorage`.
- **51 topic-based facts** across technology, science, space, computers, and general knowledge.
- **Backend is optional:** the frontend includes local catalogue, facts, and demonstration currency data as a fallback.
- **Privacy-minded by design:** tool inputs and calculations stay in the browser; no sign-up is needed.

## Tool catalogue

| Category | Tools |
| --- | --- |
| Calculators (5) | Standard Calculator, Percentage Calculator, GST Calculator, Age Calculator, EMI Calculator |
| Converters (4) | Length Converter, Weight Converter, Temperature Converter, Currency Converter |
| Text & Productivity (2) | Word & Character Counter, Case Converter |
| Developer Tools (5) | JSON Formatter, Base64 Encoder / Decoder, URL Encoder / Decoder, Password Generator, Number System Converter |
| Data & Information (4) | Simple Chart Maker, CSV Viewer, QR Code Generator, Random Facts Generator |
| Electrical Tools (5) | Electrical Power Converter, Voltage Converter, Current Converter, Ohm's Law Calculator, Three-Phase Power Calculator |
| IoT & Smart Metering (5) | Electricity Bill Calculator, Energy Consumption Calculator, Electrical Energy Cost Estimator, Energy Savings Calculator, IoT Data Usage Calculator |

## Tech stack

- **Frontend:** React 18, Vite 6, React Router, Lucide React, and Recharts.
- **Backend:** Node.js and Express 4.
- **Other browser libraries:** `qrcode` for local QR-code generation.

## Get started

### Prerequisites

- Node.js 18 or newer
- npm

### Clone the repository and install dependencies

```bash
git clone https://github.com/jasxhn/Toolsy.git
cd Toolsy
npm ci
npm ci --prefix backend
npm ci --prefix frontend
```

### Start the app

```bash
npm run dev
```

The development command starts both services:

- **Frontend:** [http://localhost:5173](http://localhost:5173)
- **API:** [http://localhost:5000](http://localhost:5000)

To run only one service, start it in its own terminal:

```bash
npm run dev --prefix frontend
npm run dev --prefix backend
```

The frontend works without the API and falls back to its bundled data. The API adds the catalogue, facts, health status, and demonstration currency-rate endpoints.

## Build and preview

Create a production frontend bundle:

```bash
npm run build
```

The generated static files are written to `frontend/dist`. To preview that build locally, run:

```bash
npm run preview --prefix frontend
```

The API is a separate Node.js service and can be started with:

```bash
npm start --prefix backend
```

## API reference

The Express API listens on port `5000` by default. All endpoints are read-only `GET` routes.

| Method | Endpoint | Response |
| --- | --- | --- |
| `GET` | `/api/health` | Service status (`status: "ok"`, `service: "toolbox-api"`) |
| `GET` | `/api/tools` | `count` and `tools` array (30 entries) |
| `GET` | `/api/facts` | `count` and `facts` array (51 entries) |
| `GET` | `/api/currency-rates` | `base` (`INR`), a `rates` map, and a disclaimer |

Example:

```bash
curl http://localhost:5000/api/health
```

### Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | Port used by the Express API. |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Origin allowed by the API's CORS configuration. |

The frontend's API requests currently target `http://localhost:5000`. If you change the API port or deploy the frontend and API on different origins, update the frontend API base URL and the API's CORS origin to match.

## Data and privacy

Tool calculations—including CSV preview and QR-code generation—are performed in the browser. Tool input is not submitted to the API. Favourites, recent tools, and the preferred category are stored in browser `localStorage` on the user's device.

Currency conversion uses locally maintained **demonstration rates**, not live market data. Do not use those rates for financial decisions.

## Project structure

```text
backend/
  data.js              # API catalogue, facts, and demonstration rates
  server.js            # Express API
frontend/
  src/
    components/        # Shared layout, navigation, and tool cards
    context/           # Application state
    data/tools.js      # Browser-side catalogue, facts, and rates
    pages/             # Home, catalogue, fact, and tool pages
    tools/             # Calculator, converter, text, developer, data, and electrical tools
    utils/storage.js   # localStorage helpers
  vite.config.js
package.json           # Root development and build scripts
```
