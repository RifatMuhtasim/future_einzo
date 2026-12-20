## Context to give Claude Code first

> Read `CLAUDE.md` before doing anything else. This repo already has a working offline-sync system for **teachers** (paper QR sheets → scan → AI marking), built as: `accounts` (School, User with role teacher/school_admin/system_admin), `students`, `sheets`, `reports`, `sync` (UUID-keyed `SyncableModel`, a push/pull registry, Dexie mirror on the frontend). That system is paper-first and offline-first on purpose — it stays exactly as it is.
>
> What I'm asking for now is a **second, connected system**: a multi-tenant parent/admission/marketing portal that sits on the same backend. It is **not** offline — parents and admins are assumed to be online, on a phone or laptop. Don't route any of this through the Dexie/outbox machinery; it's a normal DRF + React web app.

---

## 1. Multi-tenant foundation (build this first, nothing else works without it)

- Extend `accounts.School` with a `mode` field (`kindergarten`, `government_primary`, `street_children`, `rohingya_camp`, extensible via a `TextChoices`/registry, not scattered `if`s) and `is_commercial` (kindergartens are paid tenants; government/street-children/Rohingya schools are free — this must gate billing-related features, not pedagogical ones). Add `logo`, `cover_photo`, and bilingual content fields (see §4) to the School record.
- **Fix the known gap called out in `CLAUDE.md` before adding new data**: `GET /sync/pull` is currently unscoped — it returns every school's records to any authenticated teacher. Scope both `push` and `pull` by the requesting user's `school`. This was already flagged as a blocker for real multi-school data, and we're about to load real multi-school data.
- Tenant isolation must hold for every new model below: a record always belongs to exactly one `School`, and no cross-school leakage in any list/detail endpoint.

## 2. Identity and the per-school uniqueness rule (the trickiest part — design this deliberately)

Requirement: the same email/phone can be used to sign up at School A and School B as **separate, unrelated accounts**, but cannot be reused twice **within the same school**. Concretely: unique constraint on `(school, email)` and `(school, phone)`, not a global unique constraint.

The current `accounts.User` is a Django `AbstractUser` with a globally-unique `username`/`email` — that model cannot represent "the same email, two different schools" as-is. Decide and implement one clear approach rather than patching around Django auth:

- Keep `django.contrib.auth` for Django-admin/staff login only if needed, but give every portal account (Parent, Teacher, Admin, Owner) its own UUID-keyed profile table with `(school, email)` / `(school, phone)` unique constraints enforced at the DB level, plus a custom authentication backend that authenticates by `(school, identifier, password)` — i.e., login always happens in the context of one tenant's page, never globally.
- Every profile (Parent, Teacher, Admin, Owner, Student) gets its own UUID primary key, consistent with the existing `SyncableModel` pattern — but **only `Student` needs to inherit `SyncableModel` and be sync-registered** (teachers work with students offline). Parent/Admin/Owner/AdmissionRequest/SchoolPage are plain server-side models with normal REST endpoints; don't force them through `sync/registry.py`.
- Roles: `owner`, `admin`, `teacher` (existing three, minus the current flat `school_admin`/`system_admin` split — fold into `owner`/`admin`), plus new `parent`.

## 3. Student profile and admission flow

- Extend `students.Student` (still `SyncableModel`, still teacher-syncable) with: `photo`, `blood_group`, `parent` (FK to Parent, nullable — a parent attaches a student at signup; an admin can create both at once), `requested_class`, `admission_status` (`draft` / `requested` / `accepted` / `rejected`).
  - Remember this touches the existing offline machinery: bump the Dexie schema version in `db/index.ts`, add the new fields to `db/types.ts`, and add them to `StudentSyncSerializer`'s field list — the camelCase/snake_case conversion in `syncEngine.ts` must keep working for the new fields too.
- Add an `AdmissionRequest` model (student, requested_class, status, decided_by, decided_at, notes) if you want a history of decisions rather than just a status field on `Student` — prefer this; it gives admins an auditable queue instead of overwriting state.
- Parent flow: sign up with mobile-or-email + password (scoped to the school whose page they're on) → create one or more student profiles (photo, name, blood group, requested class) → "Request Admission" → request appears in the admin queue for that school only.
- Admin/owner flow: view the admission queue filtered by class, accept or reject, and — because many parents here are illiterate and can't self-register — create a Parent profile and attach a Student **on their behalf**, from an admin-only "Add Parent" page with a "View Profile" link into what the parent would see.

## 4. Public marketing page (per tenant, bilingual)

- One public, unauthenticated page per school at its own route/subdomain, in Bangla and English (simple language toggle, not two separate deployments). Owner/admin edit cover photo, logo, and bilingual text/activity content — store as structured fields or a JSON content block per locale, consistent with the `content = JSONField()` pattern already used on `ActivitySheet`.
- Signup ("Admit") and Login buttons top-right, both scoped to that school's tenant.

## 5. Roles, sidebars, and permissions

| Capability | Owner | Admin | Teacher | Parent |
|---|---|---|---|---|
| Edit school page/branding | ✓ | ✓ | – | – |
| View admission queue, accept/reject | ✓ | ✓ | – | – |
| Create Parent + Student on their behalf | ✓ | ✓ | – | – |
| View student list by class, open/edit a student | ✓ | ✓ | ✓ | own children only |
| "View as Parent" (open a student's profile with parent-level edit rights) | ✓ | ✓ | ✓ | – |
| Manage own profile/photo | ✓ | ✓ | ✓ | ✓ |

- Owner/admin/teacher share one sidebar shell; admission-queue and parent-creation entries are simply hidden (not just disabled) for teachers. Parent gets a visually distinct sidebar: list of their children, each with a status chip and a link straight into that child's profile/edit page.
- "View as Parent"/"View as Student" is impersonation of another account — scope it strictly to staff of the *same school*, and log who impersonated whom and when; don't build it as a silent role-swap.

## 6. Frontend architecture decision

Build this as a **new, separate frontend app** (e.g. `frontend/future_einzo_portal/`), not inside the existing `future_einzo_app` PWA — that app is purpose-built for teachers' offline scanning workflow (Dexie, service worker, Capacitor/Android) and a public marketing site plus always-online parent/admin portal doesn't belong in it. Both frontends talk to the same Django backend; the portal just uses plain REST calls (no Dexie/outbox).

## 7. Delivery

Phase it: (1) School `mode`/tenancy + fixed sync scoping, (2) tenant-scoped auth for all four roles, (3) Student/AdmissionRequest model changes + migrations, (4) admin/teacher/parent portal UI and permissions, (5) public bilingual marketing page. Add regression tests for the new uniqueness constraints and for sync scoping, the same way `sync/tests.py` already covers push/pull invariants. Flag anywhere you have to choose between two reasonable designs rather than silently picking one.