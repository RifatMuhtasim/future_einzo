# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Future Einzo is a paper-first, AI-powered learning system for young children in Bangladesh: teachers print QR-coded activity sheets, children complete them with a pencil, teachers scan them back in, and AI marks the answers. **No child needs a device** — which is why the whole system is built offline-first. Classrooms are assumed to have intermittent connectivity at best.

`README.md` and `docs/` cover the research vision; the code is at scaffolding stage (working sync plumbing, no AI-marking logic, no real UI design yet).

## Repository layout

```
backend/future_einzo_sys/   Django + DRF API (the sync server)
frontend/future_einzo_app/  Vite + React + TS PWA, wrapped by Capacitor for Android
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

Frontend — all from `frontend/future_einzo_app/`:

```bash
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build; also emits the service worker
npm run lint     # oxlint
```

There is no frontend test runner configured.

Both servers are also defined in `.claude/launch.json` as `future-einzo-backend` and `future-einzo-frontend`.

Android build (needs a JDK and the Android SDK, neither installed by default here):

```bash
npm run build && npx cap add android && npx cap sync android
cd android && ./gradlew assembleDebug
```

## Settings and secrets

Settings are split: `config/settings/base.py`, `dev.py` (SQLite, `DEBUG=True`), `prod.py` (PostgreSQL). `manage.py`, `wsgi.py` and `asgi.py` all default to `config.settings.dev` — pass `DJANGO_SETTINGS_MODULE=config.settings.prod` for production.

`base.py` calls `load_dotenv(BASE_DIR / ".env")`, so secrets live in **`backend/future_einzo_sys/.env`** (gitignored; `.env.example` is the template). It holds `DJANGO_SECRET_KEY`, `DJANGO_CORS_ALLOWED_ORIGINS` and the Postgres credentials.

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

**Known gap:** pull is unscoped — any authenticated teacher receives every record from every school. Accepted for now at scaffolding stage; it must be scoped by school/teacher before real or multi-school data is loaded.

## Frontend sync engine

`src/sync/syncEngine.ts` mirrors the server into Dexie (IndexedDB).

**Field casing is the thing to get right.** The backend speaks `snake_case`, Dexie records are `camelCase`, and the engine converts in both directions — `fromServer()` on pull, `toServer()` on push. Pushing a camelCase payload without `toServer()` means DRF ignores every field: creates land as blanks and `isDeleted` soft-deletes never propagate. Both directions must stay in step.

`queueChange()` and `queueDelete()` write to Dexie **first**, then enqueue to the outbox. That ordering is what makes the app usable offline — the edit is visible immediately and reaches the server whenever the device next connects.

`isDeleted` is deliberately **not** a Dexie index: IndexedDB rejects booleans as keys, so `.where('isDeleted')` throws `DataError`. Filter on it instead. (`updatedAt` holds an ISO-8601 string, which does sort correctly as a key.) The schema is at version 2 for this reason; changing indexes requires a new `db.version(n).stores({...})` block.

Auth is DRF `TokenAuthentication`: `login()` in `src/api/client.ts` exchanges credentials at `/api/auth/token/` and an interceptor attaches `Token <key>`. There is no login UI yet — sync will 401 until a token is in `localStorage`.

## Verifying changes

Both servers run locally, so sync changes should be exercised end-to-end rather than only unit-tested: push a record from the browser, confirm it in the Django DB, pull it back. Several of the bugs above passed a build and typecheck cleanly and only showed up when the two halves actually talked to each other.
