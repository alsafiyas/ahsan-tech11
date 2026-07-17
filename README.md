# ERP System — Business Management Platform

A modular ERP / business-management web app. Built with **React + TypeScript + Vite + Tailwind CSS**, with a data-driven module architecture so each of the 25+ business modules can be extended independently.

## Features

- **Auth** — login page + protected routes (mock auth persisted to `localStorage`).
- **Dashboard** — KPI cards + area/bar/pie charts (recharts).
- **25+ modules** grouped in a collapsible sidebar: Security, User Management, HR,
  Attendance, Payroll, Sales, CRM, Products, Warehouse, Purchasing, Service Center,
  Installation, Vehicles, Assets, Access Control, CCTV, Finance, Reports, Analytics,
  Notifications, Calendar, Tasks, Documents, Branches, Settings, AI, Mobile.
- **Fully-working CRUD** (add / edit / delete / search / CSV export, persisted to
  `localStorage`) for the core modules — marked with a green dot in the sidebar.
  Remaining modules render a "coming soon" placeholder within the same architecture.
- **i18n** — Uzbek / Russian / English, switchable at runtime.
- **Dark mode** + responsive layout (mobile drawer sidebar).

## Architecture

| File | Responsibility |
| --- | --- |
| `src/modules.ts` | Single source of truth: all module groups + items (drives sidebar & routes). |
| `src/crud.ts` | Column schemas + seed data for the fully-implemented CRUD modules. |
| `src/store.ts` | Generic `localStorage`-backed collection hook powering CRUD. |
| `src/components/DataTable.tsx` | Reusable table with search, add/edit modal, delete, CSV export. |
| `src/pages/ModulePage.tsx` | Renders a CRUD table if the route has a config, else a placeholder. |
| `src/i18n.tsx` `src/theme.tsx` `src/auth.tsx` | Context providers. |

Adding a new fully-working module = add a `CRUD` entry in `src/crud.ts` (columns + seed).
No new routes or components required.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint     # oxlint
```

Log in with any email / password (demo).
