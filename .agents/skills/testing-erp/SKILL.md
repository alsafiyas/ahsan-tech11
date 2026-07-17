---
name: testing-erp
description: How to run and UI-test the modular ERP web app (React + Vite + Tailwind, client-side mock auth + localStorage). Covers dev server, login, CRUD/i18n/theme paths, and a browser-launch workaround.
---

# Testing the ERP app

## Run it
- `cd <repo> && npm install && npm run dev` → serves at http://localhost:5173 (falls back to 5174 if 5173 is busy — check the vite log).
- Fully client-side: no backend, no credentials. State lives in `localStorage`.

## Login / auth
- `/login` email is prefilled `admin@company.uz`; any email/password works (mock). Submitting navigates to `/app`.
- Session key: `localStorage['erp-user']`. Protected routes (`/app/*`) redirect to `/login` when it's absent.
- Verify session/data **persistence functionally by reloading the page** rather than reading raw localStorage keys.

## Where features live (for test navigation)
- Dashboard `/app`: 4 KPI cards + area/pie/bar charts (recharts). Subheading shows the group count ("27 modul").
- Sidebar: Dashboard link + 27 collapsible groups. A **green dot** marks modules that have a CRUD config (see `src/crud.ts`); e.g. CRM > Leads, Customers.
- CRUD (Add/Edit/Delete/Search/Export) is generic via `src/components/DataTable.tsx`. Good target: CRM > Leads (`/app/crm/leads`). Delete uses a native `confirm()` dialog. Export downloads `export.csv` to `~/Downloads`.
- Non-CRUD items (e.g. Security > Login) render a "coming soon" placeholder card — not a crash.
- i18n: top-bar dropdown switches UZ / RU / EN (`src/i18n.tsx`); persists in `localStorage['lang']`.
- Dark mode: moon/sun toggle in top bar toggles `<html>.dark`; persists in `localStorage['theme']`.

## Browser-launch workaround (environment-specific)
- The managed `google-chrome` launcher (posts to `http://localhost:29229`) and the `browser_console`/`read_dom` tools may fail if the CDP service isn't running.
- Workaround: launch Chromium directly on the VNC display, e.g.
  `DISPLAY=:0 nohup /opt/.devin/playwright_browsers/chromium-*/chrome-linux/chrome --no-first-run --start-maximized --remote-debugging-port=29229 <url> &`
- computer-use (VNC screenshots/clicks) then works. NOTE: the `browser_console`/`read_dom` CDP tools still won't attach to a manually launched Chromium unless you also add `--remote-allow-origins=*`. If you need those tools, include that flag at launch; otherwise verify via UI + reloads.
- Maximize with `wmctrl -r :ACTIVE: -b add,maximized_vert,maximized_horz` (run with `DISPLAY=:0`).
