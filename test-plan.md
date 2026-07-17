# ERP App — Test Plan (PR #1, branch devin/1784268672-erp-app)

App under test: http://localhost:5173 (Vite dev server, client-side only, mock auth + localStorage).

Code references informing this plan:
- Auth/login + storage key `erp-user`: `src/auth.tsx:17,28-37`; login navigates to `/app`: `src/pages/Login.tsx:14-18` (email prefilled `admin@company.uz` L11).
- Protected route redirect to `/login`: `src/App.tsx:9-13,19-31`.
- Dashboard 4 KPIs + Area/Pie/Bar charts: `src/pages/Dashboard.tsx:108-179`.
- Sidebar: Dashboard link + 27 groups (`src/modules.ts:56-484` = 27 groups), green dot only when `getCrud` exists: `src/components/Sidebar.tsx:72,85-87`.
- CRUD table (Add/Edit/Delete/Search/Export): `src/components/DataTable.tsx` (search L87-92, export `export.csv` L65-77, edit pencil L148-150, delete confirm L151-159, add L98-100).
- CRUD data + collection localStorage key `erp:crm.leads`: `src/store.ts:18-24` (key `erp:<name>`, name=`crm.leads` per `ModulePage.tsx:11`), leads seed 3 rows `src/crud.ts:63-82`.
- Placeholder ("coming soon") for non-CRUD items: `src/pages/ModulePage.tsx:23-34,61`; e.g. security/login is NOT in CRUD map → placeholder.
- i18n dropdown + labels (uz/ru/en): `src/components/Topbar.tsx:28-39`, dicts `src/i18n.tsx:7-206`, lang key `lang` L228.
- Dark mode toggle sets `html.dark` + persists `theme`: `src/theme.tsx:17-24`, `src/components/Topbar.tsx:41-43`.

Pre-req: start on `/login` (logged out — clear `erp-user` if needed).

---

## Test 1 — Login + session persistence + protected route
1. Go to `/login`. Expect email field prefilled with `admin@company.uz`.
2. Click "Log in" (blank password ok).
   - PASS: URL becomes `/app`; dashboard "Welcome, Admin 👋" heading visible.
   - Check localStorage `erp-user` exists and contains `"email":"admin@company.uz"`.
3. Reload `/app` → still on dashboard (not redirected). PASS if dashboard stays.
4. Open user menu (top-right avatar) → click "Log out". Expect redirect to `/login`.
5. Manually navigate to `/app` while logged out.
   - PASS: redirected back to `/login` (protected route works). FAIL if dashboard renders.
6. Log back in for remaining tests.

## Test 2 — Dashboard renders (KPIs + 3 charts)
- PASS: exactly 4 KPI cards with values `$248,500`, `1,284`, `642`, `48`; Area chart (Sales trend), Pie chart (By module, 5 legend colors), Bar chart all render with visible SVG (not blank/error).
- Sub-heading shows `27 modules`.

## Test 3 — Sidebar: 27 groups + green dots + navigation
1. Count top-level groups under Dashboard link = 27.
2. Expand "CRM" group (click). Sub-items appear; "Leads" and "Customers" show a green dot; a non-CRUD item like "Meetings" has NO dot.
3. Click "Leads" → URL `/app/crm/leads`, table renders with 3 seed rows (Sardor Aliyev, Malika Tosheva, Jasur Nazarov).
   - Adversarial: green dots must appear ONLY on implemented modules, distinguishing broken (dots everywhere / none) from correct.

## Test 4 — CRUD on CRM Leads (core)
Starting state: 3 rows, footer "Total: 3".
1. **Add**: Click "Add" → modal opens titled "Add". Fill Lead=`Test Lead QA`, Company=`QA Corp`, Phone=`+998 90 000 00 00`, Value=`99000`, Status=`Qualified`. Click Save.
   - PASS: modal closes; new row `Test Lead QA` appears at TOP; footer "Total: 4".
2. **Edit**: Click pencil on `Test Lead QA` row → modal titled "Edit" prefilled with `Test Lead QA`/`QA Corp`. Change Company to `QA Corp Ltd`. Save.
   - PASS: row now shows `QA Corp Ltd`; still Total 4 (updated, not duplicated).
3. **Search**: Type `Test` in search box.
   - PASS: only the `Test Lead QA` row shows; footer "Total: 1". Clear search → back to 4.
4. **Persistence**: Reload page. PASS: `Test Lead QA` (with `QA Corp Ltd`) still present, Total 4. Confirm localStorage key `erp:crm.leads` contains it.
5. **Delete**: Click trash on `Test Lead QA` → native confirm dialog "Delete this record?" → accept.
   - PASS: row removed; footer "Total: 3"; reload keeps it at 3 (delete persisted).
6. **Export**: Click "Export". PASS: a file `export.csv` downloads; verify contents have header `Lead,Company,Phone,Value ($),Status` and 3 data rows.

## Test 5 — Placeholder module (no crash)
1. Navigate to Security > Login (`/app/security/login`).
   - PASS: "coming soon" placeholder card renders — heading "This module is coming soon" + construction icon; NO table, NO crash/blank screen.

## Test 6 — i18n language switch
1. On an app page, top-bar language dropdown = default `O'zbekcha` (uz). Group names in sidebar are Uzbek (e.g. Security = "Xavfsizlik").
2. Switch dropdown to `Русский`.
   - PASS: sidebar group names + common labels switch to Russian: "Security"→"Безопасность", "CRM"→"CRM", "Add" button→"Добавить", search placeholder→"Поиск". 
3. Switch to `English`: "Безопасность"→"Security", button→"Add".
   - Adversarial: verify at least 2 distinct chrome strings change per language (not just one), so a partial/broken i18n is caught.

## Test 7 — Dark mode toggle + persistence
1. Click moon icon in top bar.
   - PASS: UI switches to dark theme (dark backgrounds); `<html>` gains `dark` class; icon becomes sun.
2. Reload page. PASS: still dark (persisted via localStorage `theme=dark`).
3. Toggle back to light (sun icon) to leave clean state; PASS: returns to light.
