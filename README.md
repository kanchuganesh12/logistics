# Abhiram Logistics — Website

A modern logistics, storage & relocation company website. React (Vite) frontend + FastAPI/MongoDB
lead-capture backend.

> Brand, contact details, cities and copy all live in data/config files — no CMS. To rebrand,
> edit `frontend/src/data/site.js` (name, phone, email, WhatsApp, address, socials).

## Structure

```
frontend/   React 18 + Vite + Tailwind + framer-motion + react-router + react-helmet-async
backend/    FastAPI + Motor (async MongoDB) — POST/GET /api/leads
```

## Frontend

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

Env: `frontend/.env` → `VITE_API_URL` (points at the backend, default `http://localhost:8000`).

Deploy `dist/` as a static site (DigitalOcean App Platform / Render static site). `public/_redirects`
handles SPA fallback routing.

### Where to edit content
- `src/data/site.js` — brand, phones, email, WhatsApp number, address, socials, map embed
- `src/data/services.js` — the 7 services (drives home grid + `/services/:slug` pages)
- `src/data/testimonials.js`, `clients.js`, `stats.js`, `team.js`, `gallery.js`, `nav.js`

### Images / logos
Swap the Unsplash placeholder URLs in the data files for your own files under `public/images/…`.
Client logos: drop `public/clients/<name>.svg` (marquee falls back to a text chip if missing).

## Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env      # then fill in real values
uvicorn main:app --reload # http://localhost:8000  (docs at /docs)
```

`.env`:
- `MONGODB_URI` — MongoDB / Atlas connection string
- `DB_NAME` — database name (`logistics`)
- `ADMIN_API_KEY` — secret for `GET /api/leads` (sent as `X-API-Key` header)
- `ALLOWED_ORIGINS` — comma-separated frontend origins for CORS

### API
- `POST /api/leads` — public. Body: `{name, phone, email?, source, details, message?}`.
  Validates a 10-digit Indian mobile, stores in the `leads` collection with `status:"new"` +
  `created_at`. `source` ∈ `quote_storage | quote_logistics | quote_packers | contact | service_page`.
- `GET /api/leads` — protected by `X-API-Key`. Returns leads newest-first (internal use).
- `GET /health` — health check.

Lead flow from the site: the quote widget/forms POST here **and** open WhatsApp with a pre-filled
message. If the API call fails, WhatsApp still opens so the lead isn't lost.

## Verified
- ✅ Frontend production build passes (`vite build`), routes code-split via `React.lazy`.
- ✅ Backend imports cleanly; routes registered; phone normalization + `source` enum validation tested.
- ⚠️ Live MongoDB write not exercised in the build environment (no outbound network). Run the
  backend locally with a reachable `MONGODB_URI` to confirm inserts.
