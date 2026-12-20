# Deploying Future Einzo with per-school domains

Each school can run on its own address (`www.idealschool.com`). They all point at
the **same server and the same portal build**; the portal asks the API which
school owns the address it was opened on. Nothing is rebuilt or configured per school.

```
browser ─ https://www.idealschool.com ─▶ Caddy ─▶ portal files (one build)
                                          │
                  portal JS ─ https://api.example.com ─▶ Caddy ─▶ Django
```

## One-time setup

1. **Backend** (`backend/future_einzo_sys/.env`, from `.env.example`):
   - `DJANGO_SECRET_KEY` — long random value (production refuses to start without it).
   - `DJANGO_ALLOWED_HOSTS=api.example.com,127.0.0.1` — the API's own hosts, **not** school domains.
     `127.0.0.1` is needed for Caddy's certificate check (see the `Caddyfile`).
   - `DJANGO_CORS_ALLOWED_ORIGINS=https://portal.example.com` — only the shared portal.
     School domains are allowed automatically from the database.
   - `DJANGO_NUM_PROXIES=1` — Caddy is one proxy; without it all users share one rate limit.
   - PostgreSQL settings, then `python manage.py migrate` and `create_account` for a first owner.
   - Run with a real server, e.g. `gunicorn config.wsgi` with `DJANGO_SETTINGS_MODULE=config.settings.prod`.
2. **Portal build**: `VITE_API_BASE_URL=https://api.example.com npm run build` in
   `frontend/future_einzo_portal/`, then copy `dist/` to `/srv/future-einzo/portal`.
   (`VITE_*` values are baked into the bundle and are public; never put a secret there.)
3. **Caddy**: edit the placeholders in `deploy/Caddyfile`, `caddy validate`, `caddy reload`.
4. Point a monitor at `https://api.example.com/api/health/` (returns 200 `{"status":"ok"}`, or 503 if the database is down).

## Connecting a school's domain

1. In **Django admin → Schools → (the school)**, add the domain under *School domains*
   (`www.idealschool.com`; scheme, path and capitals are cleaned up for you).
2. The school points DNS for **both** `www.idealschool.com` and `idealschool.com` at your server
   (`idealschool.com` is served as the same school automatically).
3. Open `https://www.idealschool.com`. The first visit takes a few seconds while Caddy gets a certificate.

Order matters: register first, DNS second. Until a domain is registered, Caddy refuses to issue
a certificate for it, and the portal on the shared host still reaches the school via search.

Check a domain without a browser:

```bash
curl -s "https://api.example.com/api/public/resolve-domain/?domain=www.idealschool.com"   # 200 + school
curl -s -o /dev/null -w "%{http_code}\n" "https://api.example.com/api/public/resolve-domain/?domain=unknown.com"  # 404
```

## Rules the system enforces

- **Only operators add domains** (Django admin). Schools cannot self-register one, so nobody can claim another school's name.
- A host is unique across schools, and `x.com` / `www.x.com` count as one site.
- The API host and the shared portal host can never be registered as a school's domain.
- A sign-in page on school A's domain cannot sign in to school B (refused, and logged to `future_einzo.security`).
- Deactivating a domain (or the school) stops it resolving and stops browsers on it from calling the API.

## Known limits / next steps

- **Rate limits are per process.** Django's default cache is in-memory, so with N gunicorn workers a
  limit of 20/min is really up to 20×N/min. Configure a shared cache (Redis) before relying on them.
- Uploaded photos live on local disk (`MEDIA_ROOT`). Use object storage for more than one server or for backups.
- `SECURE_HSTS_INCLUDE_SUBDOMAINS`/`PRELOAD` are left off deliberately; enable only if every subdomain of the API's domain is HTTPS-only.
- Not verified here: the Caddyfile against a live Caddy, and the migrations against PostgreSQL
  (`accounts/0002` adds, backfills and constrains `School.slug` in one migration; run it on a copy of production data first).
