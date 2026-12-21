# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Future Einzo is a paper-first, AI-powered learning system for young children in Bangladesh: teachers print QR-coded activity sheets, children complete them with a pencil, teachers scan them back in, and AI marks the answers. **No child needs a device** — which is why the whole system is built offline-first. Classrooms are assumed to have intermittent connectivity at best.

`README.md` and `docs/` cover the research vision; the code is at scaffolding stage (working sync plumbing, no AI-marking logic, no real UI design yet).

## Repository layout

```
backend/future_einzo_sys/   Django + DRF API (sync server + portal API)
frontend/future_einzo_app/  Vite + React + TS offline PWA for teachers, wrapped by Capacitor for Android
frontend/future_einzo_portal/  Vite + React + TS always-online portal (parents, admins, teachers, owners, public school pages)
frontend/shared/            @future-einzo/shared: API client, casing, domain vocabulary used by both apps (npm workspace, no build step)
deploy/                     Caddyfile + README for per-school domains in production
.github/workflows/ci.yml    CI: backend (SQLite + PostgreSQL), frontends, Caddy config
docs/                       Research and policy documents
```

Both halves were scaffolded from `prompt.md` (backend) and `another_prompt.md` (frontend) at the repo root; those files describe the intended shape.

## Commands

Backend — all from `backend/future_einzo_sys/`, with the venv active (`source ../venv/bin/activate`):

```bash
python manage.py runserver          # http://localhost:8000
python manage.py test               # full suite
python manage.py test sync.tests.SyncPushPullTests.test_push_requires_authentication   # single test
python manage.py makemigrations --check --dry-run                                      # verify none pending
```

Frontend — one npm workspace rooted at `frontend/` (shared package, offline app, portal; a single `package-lock.json`). Run everything from `frontend/`:

```bash
npm ci               # exact install from the lockfile (npm install when changing dependencies)
npm run lint         # oxlint, every workspace
npm run typecheck    # tsc -b / tsc --noEmit, every workspace
npm test             # vitest, every workspace (shared, offline app, portal)
npm run build        # tsc -b && vite build (the offline app also emits the service worker)
npm test --workspace future_einzo_portal     # one workspace
npx vitest run --root future_einzo_portal src/auth/guards.test.tsx    # one file
```

Dev servers are per app: `npm run dev --workspace future_einzo_app` (http://localhost:5173).

The portal dev server is `npm run dev --workspace future_einzo_portal` (http://localhost:5174). For local data, `python manage.py seed_demo` (DEBUG only) creates two schools with one account per role; `python manage.py create_account` makes a real first owner.

The three servers are defined in `.claude/launch.json` as `future-einzo-backend`, `future-einzo-frontend` and `future-einzo-portal`.

Backend on real PostgreSQL (production's engine; SQLite is more forgiving and hid two migration bugs). `config/settings/ci.py` is the dev settings on Postgres:

```bash
POSTGRES_HOST=localhost python manage.py test --settings=config.settings.ci
ruff check .                        # lint: undefined names, unused imports (config in ruff.toml)
```

Android build (needs a JDK and the Android SDK, neither installed by default here):

```bash
npm run build && npx cap add android && npx cap sync android
cd android && ./gradlew assembleDebug
```

## Settings and secrets

Settings are split: `config/settings/base.py`, `dev.py` (SQLite, `DEBUG=True`), `prod.py` (PostgreSQL). `manage.py`, `wsgi.py` and `asgi.py` all default to `config.settings.dev` — pass `DJANGO_SETTINGS_MODULE=config.settings.prod` for production.

`ci.py` is dev plus PostgreSQL (see Commands). `base.py` calls `load_dotenv(BASE_DIR / ".env")`, so secrets live in **`backend/future_einzo_sys/.env`** (gitignored; `.env.example` is the template). It holds `DJANGO_SECRET_KEY`, `DJANGO_CORS_ALLOWED_ORIGINS` and the Postgres credentials.

The frontend's `.env` is **not** secret — Vite inlines `VITE_*` vars into the browser bundle at build time. It only holds `VITE_API_BASE_URL`, and `api/client.ts` throws at startup if that is unset.

## Sync architecture

This is the part that needs reading several files to understand, and the part most changes touch.

**The syncable contract.** `sync/models.py` defines an abstract `SyncableModel` that every syncable model inherits (`Student`, `Skill`, `ActivitySheet`, `Answer`, `Report`): a UUID primary key, `updated_at` (`auto_now`), and `is_deleted` for soft deletes. Deletes are always soft — a hard delete cannot propagate to a client that was offline when it happened.

The UUID pk is declared `editable=True`. This is deliberate and load-bearing: DRF marks non-editable model fields read-only, which would make the serializer silently discard the client-generated id and mint a new one. Offline clients must be able to create records with their own ids.

**The registry.** `sync/registry.py` maps the model name clients send (`"Student"`) to a `(model, serializer)` pair. **Adding a syncable model means adding a serializer in `sync/serializers.py` and an entry here** — the push and pull views are generic over this dict and need no other change.

**Push** (`POST /sync/push`) takes `{"changes": [{"model": ..., "data": {...}}, ...]}` and upserts each record by UUID, resolving conflicts last-write-wins on `updated_at`. Three invariants, each covered by a regression test in `sync/tests.py` and each the subject of a past bug:

- Records are validated and reported **individually**. One bad record must never abort the batch — an offline client's queue would never drain. Each gets `accepted`, `conflict_skipped` or `rejected`.
- `partial=True` applies to **updates only**. Applying it to creates disables required-field validation, which silently writes blank records.
- Client timestamps are normalised by `parse_sync_timestamp()`. Device clocks send naive or malformed values; a naive datetime compared against the database's aware `updated_at` raises `TypeError`. Naive values are assumed UTC, unparseable ones ignored.

A `rejected` record stays in the client outbox on purpose, so a record whose foreign key has not synced yet succeeds on a later retry.

**Pull** (`GET /sync/pull?since=<ISO-8601>`) returns everything with `updated_at > since` across all registered models, soft-deleted rows included, plus a `server_time` the client stores as its next `since`. `server_time` is read *before* the queries run so a record saved mid-request is picked up next time rather than skipped.

**Tenant scoping.** Every registry entry in `sync/registry.py` is a `SyncEntry(model, serializer, scope, tenant_writable)`. `scope` is the ORM path to the owning school (`"school"` for Student, `"student__school"` for Answer/Report, `None` for shared content). Pull filters by `request.user.school_id`; push looks existing records up *inside* the caller's school (another school's id is rejected, never overwritten), rejects a create or move into a different school, and rejects ids that already exist elsewhere. **Skill and ActivitySheet are shared curriculum**: every school pulls them, and school accounts cannot push them (`tenant_writable=False`) because one teacher's write would change every school's content. Parents cannot use sync at all (staff roles only). Each invariant has a test in `sync/tests.py` (`SyncTenantScopingTests`).

## Tenancy and identity

A tenant is an `accounts.School` (`slug`, `mode`, `is_commercial`, `is_active`). Mode-specific behaviour lives only in `accounts/modes.py` (`SCHOOL_MODE_FEATURES` + `school_feature()`); adding a mode is one `SchoolMode` choice and one dict entry, and views must never test `school.mode` directly. `is_commercial` is carried but billing is not wired.

Portal identities are `accounts.Account` rows (UUID pk, `school`, `role` owner/admin/teacher/parent, email, phone), **not** django-auth users: the same email or phone may exist at many schools but only once per school, enforced by DB `UniqueConstraint`s on `(school, email)` and `(school, phone)` (values are normalised first: lowercase email, digits-only phone). `accounts.User` remains `AUTH_USER_MODEL` for platform operators who use Django admin only. Login is always `(school slug, identifier, password)` through `accounts/backends.py`; tokens are `AccountToken` rows (SHA-256 stored, 30-day expiry) accepted via the same `Authorization: Token <key>` header by `AccountTokenAuthentication`. Login and signup are throttled and return one generic error.

Every portal endpoint checks the role (`accounts/permissions.py`: `HasRole`, `IsManager`, `IsStaff`) **and** scopes its queryset to `request.user.school_id`, so another school's record is a 404. Admin-style endpoints take the school from the caller, never from the URL or body.

## School domains (host-based tenancy)

Each school's portal runs on its own address: `www.idealschool.com` in production, `localhost:5100` / `5101` / `5102` in development (same build, different port; **the port is part of the host**). `accounts.SchoolDomain` (`domain` = normalised `host[:port]`, globally unique, `is_active`) maps an address to a school; `accounts/domains.py` holds `normalize_domain`, `school_for_host` (exact match first, then the `www.`/apex twin) and `school_for_origin`. Domains are **operator-managed in Django admin** (inline on School) and not self-served, so a tenant cannot claim another organisation's name. `idealschool.com` and `www.idealschool.com` count as one site and cannot belong to two schools.

- `GET /api/public/resolve-domain/?host=` returns the school (404 if none). The portal calls it once on load with `window.location.host`. It also works as `?domain=` for a reverse proxy's on-demand-TLS "ask" check (Caddy), so certificates are only issued for registered domains.
- **CORS is dynamic**: `accounts/cors.py` is connected to django-cors-headers' `check_request_enabled` signal in `AccountsConfig.ready`, so any active school domain is an allowed origin. `DJANGO_CORS_ALLOWED_ORIGINS` is only for the shared portal host and the offline app.
- **Search on the shared host redirects to the school's own address.** The public page payload carries `domain` (the school's first-connected active `SchoolDomain`, `primary_domain()`); `FindSchool` looks the school up and, if it has one, goes to `<current protocol>//<domain>/` (so `localhost:5100` in dev, `https://www.idealschool.com` in production). No domain means the school's page opens at `/<slug>`; an unknown name shows an error. Direct `/<slug>` URLs on the shared host never redirect, so a school whose DNS is not ready yet is never unreachable.
- **Unattached addresses fall back to school search.** `resolve-domain` and the public school page are the only endpoints open to any origin (public, read-only, `accounts/cors.py`), so a browser on an address with no school gets a clean 404 and the portal shows the `/:schoolSlug` search instead of an error. Sign-in from such an address still needs that host in `DJANGO_CORS_ALLOWED_ORIGINS` (the shared portal host).
- **Sign-in is bound to the domain it happens on**: login/signup read the `Origin` header, and a page served on school A's domain cannot sign in to or sign up at school B (400). Unregistered origins and non-browser clients are not restricted.
- Portal: `HostGate` resolves the host. A registered host runs the school at root paths (`/login`, `/app/...`; `TenantProvider` base `''`); an unregistered host (the shared portal, `localhost:5174`) keeps `/:schoolSlug/...`. All links come from `useTenantPaths()` in `src/tenant/useTenant.ts`; never build `/${slug}/...` by hand. Sessions are per origin (localStorage), so schools on different domains never share a login.
- **Production safeguards** (`config/settings/prod.py`, `deploy/`): the API's `ALLOWED_HOSTS` is required (fail-fast) and is the API host only, never school domains; `SECURE_REDIRECT_EXEMPT` keeps `api/public/resolve-domain/` and `api/health/` reachable over plain HTTP because the proxy's certificate check would otherwise be redirected and no school domain could get HTTPS; `NUM_PROXIES` makes throttling per real client; `reserved_hosts()` stops the API host or shared portal host being registered as a school domain; refused cross-school sign-ins log to `future_einzo.security`. `deploy/Caddyfile` + `deploy/README.md` cover on-demand TLS per school domain (written but not run against a live Caddy). `GET /api/health/` is the load-balancer probe.
- Dev: `seed_demo` registers `localhost:5100/5101/5102` for the three demo schools. `npm run dev:schools` starts the portal on all three ports (`--bypass-lock` is needed because Vite allows one dev server per project by default). Production needs the SPA served for any registered host and DNS/TLS per domain; `DJANGO_ALLOWED_HOSTS` is for the API host only.

## Portal domain (not offline, not sync-registered)

- `students.Student` is still a `SyncableModel`, now with `photo` (ImageField), `blood_group`, `parent`, `requested_class`, `admission_status`. Offline sync reads but never writes `photo`, `parent` and `admission_status`; the portal workflow owns them. New students default to `accepted` (a teacher adding a student offline enrols them); the parent endpoints set `draft`/`requested`.
- `AdmissionRequest` keeps an auditable row per decision (`decided_by`, `decided_at`, `notes`); only one `pending` request per student (partial unique constraint). `students/services.py` holds the rules (`request_admission`, `decide_admission`); a second decision gets 409.
- `ImpersonationLog` is the append-only record of staff using "view as parent/student". It does not swap role or token; the server logs each view, staff only reach their own school's students.
- `accounts.SchoolPage` holds the public bilingual page (`logo`, `cover_photo`, `content` JSON keyed by locale plus language-neutral `theme`/`grades`/`contact`/`social`, validated in `accounts/page_content.py`; every section optional so old pages keep validating, links http(s) only). `GET /api/public/schools/<slug>/page/` is unauthenticated and read-only; editing is owner/admin at `/api/admin/school-page/`. Gallery photos are `accounts.SchoolPhoto` rows (WebP thumbnail made on upload by `accounts/images.py`) at `/api/admin/school-page/photos/`, listed as `gallery` in the public payload. Schema and editing guide: `docs/ui-redesign/README.md`.
- Uploads go to `MEDIA_ROOT` (5 MB cap, verified as real images by Pillow); Django serves them only when `DEBUG`.

## Portal frontend

`frontend/future_einzo_portal/` is a plain always-online app: no PWA, Dexie or Capacitor. The school comes from the address it is served on (see School domains), or on the shared host from the route (`/:schoolSlug`, `/:schoolSlug/login`, `/:schoolSlug/app/...`); a session for school A counts as signed out at school B. `src/nav.ts` is the single role->menu table: entries a role may not use are not rendered, and `RequireRole` blocks the URL too (the API enforces it regardless). Staff share `StaffShell`; parents get `ParentShell` (both are `ShellFrame`, menus from `STAFF_NAV`/`PARENT_NAV`). `VITE_API_BASE_URL` is required and `api/client.ts` throws if it is unset.

UI rules: design tokens live in `src/index.css` (`@theme`), components in `src/components/ui/` — compose those rather than writing new styles. Every user-visible string goes through `useI18n()` (`src/i18n/strings.ts`; the Bangla dictionary must match the English shape). A school's accent colour is applied with `accentStyle()` (`src/theme/accent.ts`), which keeps it AA-readable. Signed-in screens are `lazy()` routes in `App.tsx` so the public homepage stays light. Student `grade_level` is free text holding the class *label* ("Class 1"), so map it with `gradeValue()`/`gradeLabel()` rather than comparing to `GRADE_LEVELS` values.

## Frontend sync engine

`src/sync/syncEngine.ts` mirrors the server into Dexie (IndexedDB).

**Field casing is the thing to get right.** The backend speaks `snake_case`, Dexie records are `camelCase`, and the engine converts in both directions — `fromServer()` on pull, `toServer()` on push. Pushing a camelCase payload without `toServer()` means DRF ignores every field: creates land as blanks and `isDeleted` soft-deletes never propagate. Both directions must stay in step.

`queueChange()` and `queueDelete()` write to Dexie **first**, then enqueue to the outbox. That ordering is what makes the app usable offline — the edit is visible immediately and reaches the server whenever the device next connects.

`isDeleted` is deliberately **not** a Dexie index: IndexedDB rejects booleans as keys, so `.where('isDeleted')` throws `DataError`. Filter on it instead. (`updatedAt` holds an ISO-8601 string, which does sort correctly as a key.) Version 2 exists for this reason, and changing indexes requires a new `db.version(n).stores({...})` block rather than editing an old one.

Auth is the tenant-scoped token: `login(school, identifier, password)` in `src/api/client.ts` posts to `/api/auth/login/` and an interceptor attaches `Token <key>`. The offline app now has a school/sign-in flow (`src/auth/`, staff roles only, parents are turned away). The school is looked up once through the public `GET /api/public/schools/<slug>/page/` (the same endpoint as the portal's `FindSchool`; there is no name-search endpoint, so the "name" typed is the school's slug) and remembered in `localStorage` (`einzo_app_school`); `RequireSession` guards every route; a 401 clears the token and shows the sign-in screen, while a network failure never does. Removing the school refuses while the outbox has unsynced changes, and signing in to a *different* school wipes the local Dexie copy (refused if changes are still queued). Strings live in `src/strings.ts` (`en`/`bn`, same shape). The casing converters live in `@future-einzo/shared` (`frontend/shared/src/casing.ts`, dependency-free). The Dexie schema is at version 3 (students gain `parent`, `requestedClass`, `admissionStatus` indexes).

## Shared package and tests

`@future-einzo/shared` (`frontend/shared/`) holds only what both apps must keep identical: `createHttpClient` (token storage, `Authorization: Token` header, optional 401 callback), `requireBaseUrl`, `errorMessage`, `fromServer`/`toServer`, and the domain vocabulary (`Role`, `AdmissionStatus`, `RequestStatus`, `GRADE_LEVELS`, `BLOOD_GROUPS`, `Account`, `AuthResponse`). Apps import it as TypeScript source (no build). Each app's `api/client.ts` is a thin wrapper that supplies its own base URL and token key. **A backend test (`students.tests.FrontendContractTests`) reads `shared/src/domain.ts` and fails if its values differ from the Django choices**, so change both sides together.

Tests (vitest): shared (HTTP client, 401 handling, error messages, casing), offline app (`syncEngine` against a real Dexie on `fake-indexeddb`, with only HTTP mocked), portal (route guards, tenant paths, host gate, session restore, school search redirect). They were written to pin down behaviour that previously broke: a network blip must not log users out, a rejected push entry must stay queued, push must send snake_case, `isDeleted` must not be an index. When adding a test file, mock modules with `vi.mock`, and never return a mock from `beforeEach` (vitest would call it as teardown).

## CI

`.github/workflows/ci.yml` runs on every push to main and every PR: backend on Python 3.12 and 3.14 (SQLite), backend on PostgreSQL 16 and 18 (migrations from scratch, full suite, `check --deploy`), the frontend workspace (lint, typecheck, test, build, `npm audit --audit-level=high`) and `caddy validate` on `deploy/Caddyfile`. Dependabot opens weekly update PRs. The workflow has not run on GitHub yet; every step except the Python 3.12 leg, PostgreSQL 16 and the Caddy validation was run locally from a clean checkout.

## Verifying changes

Both servers run locally, so sync changes should be exercised end-to-end rather than only unit-tested: push a record from the browser, confirm it in the Django DB, pull it back. Several of the bugs above passed a build and typecheck cleanly and only showed up when the two halves actually talked to each other.
