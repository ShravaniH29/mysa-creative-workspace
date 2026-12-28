# Mysa

A creative collaboration workspace for designers and their clients.
Keep the idea, the work and the decisions connected.

## Status
Rebuild in progress: React + TypeScript (Vite), with Supabase and Netlify to come.

- `src/marketing/` — the landing page, as React components (same markup, copy and classes as the original).
- `src/styles/baseline.css` — the original stylesheet, unchanged.
- `src/demo/` — the account-free demo workspace at `/demo` (saved in this browser only).
- `public/legacy/` — the original HTML/CSS/JS prototype, unchanged, served at `/legacy/` for side-by-side comparison. It will be removed once the React demo is confirmed.

## Run it
    npm install
    npm run dev      # http://localhost:5173
    npm run build    # production build into dist/
