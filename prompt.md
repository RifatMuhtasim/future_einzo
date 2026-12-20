### Phase 1 — Tenancy foundation + fix the unscoped sync gap

```
Read CLAUDE.md first.

Goal: turn this single-tenant-ish backend into a real multi-tenant foundation,
and fix the sync-scoping gap CLAUDE.md already flags, before any new
per-school data is loaded.

1. Extend accounts.School with:
   - mode — a TextChoices field: kindergarten, government_primary,
     street_children, rohingya_camp. Implement it so a fifth mode can be
     added later by adding one choice, not by touching logic scattered
     across the codebase — put any mode-specific feature flags in one place
     (e.g. a SCHOOL_MODE_FEATURES dict keyed by mode), not inline
     `if school.mode == ...` checks in views.
   - is_commercial (boolean, default True) — kindergartens are paid tenants;
     government/street-children/Rohingya schools are not. Don't wire billing
     yet, just carry the flag.
   Write the migration and register the new fields in accounts/admin.py's
   SchoolAdmin.

2. Fix sync/views.py: SyncPullView.get currently loops SYNC_REGISTRY and does
   model.objects.all() with no school filter — any authenticated teacher
   receives every school's data. Scope it:
   - For models with a direct school FK (Student), filter
     school=request.user.school.
   - For models that only reach School transitively (Answer.student.school,
     Report.student.school), filter through that join.
   - For Skill and ActivitySheet, which currently carry no school FK at all:
     decide and document whether they're shared curriculum content across
     every school (stays unscoped) or per-school content (needs a school FK
     added, migration included). Tell me which you picked and why.
   Apply the same per-school check in SyncPushView._apply_change on create,
   so a teacher can't create or silently overwrite a record for a different
   school.

3. Add a regression test in sync/tests.py for the scoping fix, following the
   existing pattern (one test per invariant) — e.g. "teacher at School A
   cannot pull or push School B's students."

Don't touch the frontend in this pass.
```

---

### Phase 2 — Tenant-scoped identity (Owner/Admin/Teacher/Parent)

```
Prereq: Phase 1 (School.mode, is_commercial, sync scoping) is merged.

Goal: replace the current single global-auth model with tenant-scoped
identities for four roles — Owner, Admin, Teacher, Parent — where the same
email or phone can be reused across different schools but must be unique
within one school.

Current state: accounts.User(AbstractUser) has a globally-unique username,
with role in {teacher, school_admin, system_admin} and a nullable FK to
School. This can't represent "same email, two schools, two accounts."

1. Design and implement tenant-scoped identity:
   - Every portal account gets its own UUID primary key (follow the existing
     SyncableModel id pattern: models.UUIDField(primary_key=True,
     default=uuid.uuid4, editable=True), even though these aren't
     sync-registered).
   - Enforce a UniqueConstraint on (school, email) and (school, phone) at the
     DB level — not just application-level validation.
   - Collapse the current school_admin/system_admin split into owner and
     admin; keep teacher; add parent.
   - Implement a custom authentication backend that authenticates by
     (school, identifier, password), where identifier can be email or phone
     — login always happens in the context of one school's page/subdomain,
     never globally. Decide whether to keep a thin django.contrib.auth.User
     row per account purely so Django admin keeps working, or drop it
     entirely in favor of your own session/token issuance — pick one and
     state which and why.
   - Use Django's existing password hasher utilities; don't hand-roll
     hashing.

2. New endpoints (plain DRF, not sync-registered):
   - POST /api/auth/signup/ — parent self-signup (school slug/id +
     email-or-phone + password + name).
   - POST /api/auth/login/ — scoped to a school, returns a token.
   - POST /api/admin/parents/ — owner/admin-only, creates a Parent profile
     on behalf of someone who can't self-register.
   Protect every endpoint with a permission class that checks the caller's
   role AND that the target record's school matches the caller's school.

3. Tests: duplicate (school, email) within one school is rejected; the same
   email across two different schools succeeds and produces two independent
   accounts; login with correct credentials but the wrong school fails.
```

---

### Phase 3 — Student profile extension + admission requests

```
Prereq: Phase 2 (tenant-scoped accounts, Parent role) is merged.

Goal: extend the student profile and add the admission-request workflow.

1. Extend students.Student (keep it a SyncableModel — teachers still work
   with it offline):
   - photo (ImageField or URL, your call, state which)
   - blood_group (choices)
   - parent — FK to the new Parent profile, null=True
   - requested_class (char/choice matching the school's grade levels — Play,
     Nursery, Class 1–5)
   - admission_status — choices: draft, requested, accepted, rejected
   Because Student is sync-registered, this touches the frontend too:
   - Bump the Dexie schema version in
     frontend/future_einzo_app/src/db/index.ts (add db.version(3).stores({...}),
     don't mutate version 2).
   - Add the new fields to the Student interface in src/db/types.ts.
   - Add the new fields to StudentSyncSerializer.Meta.fields in
     sync/serializers.py.
   - The existing camelCase/snake_case conversion in syncEngine.ts
     (fromServer/toServer) is generic and shouldn't need changes — verify it
     actually round-trips the new fields and add that round-trip to the
     existing sync tests.

2. Add an AdmissionRequest model (not sync-registered — admins work online):
   student FK, requested_class, status (pending/accepted/rejected),
   decided_by FK to the staff account, decided_at, notes. Prefer this over
   only a status field on Student, so there's an auditable history of each
   decision.

3. Endpoints: parent creates a Student + AdmissionRequest in one call
   ("Request Admission"); owner/admin lists the queue filterable by
   requested_class and school, and can accept/reject (writes
   decided_by/decided_at, updates Student.admission_status).

4. Tests: a teacher cannot see or decide admission requests; a parent can
   only see their own children's requests; an admin's accept/reject is
   scoped to their own school.
```

---

### Phase 4 — Portal frontend: roles, sidebars, impersonation

```
Prereq: Phases 1-3 merged (tenancy, tenant-scoped auth, Student/AdmissionRequest).

Goal: build the portal frontend — a new app, NOT the existing offline
teacher PWA.

1. Scaffold frontend/future_einzo_portal/ as a plain Vite + React + TypeScript
   app (no vite-plugin-pwa, no Dexie, no Capacitor — this is an
   always-online web app for parents/admins/teachers/owners). Point it at
   the same backend via VITE_API_BASE_URL, following the .env/api/client.ts
   pattern already used in future_einzo_app (env var required at startup,
   throws if unset).

2. Auth: login screen scoped to one school (school chosen by
   subdomain/slug/route param — pick one, say which). Store the token the
   same way (localStorage, Authorization: Token <key> interceptor) as the
   existing api/client.ts does.

3. Two sidebar shells:
   - Staff shell (owner/admin/teacher): same layout and nav items for all
     three, but admission-queue and "add parent" entries are hidden (not
     just disabled) for teacher. Student list filterable by class; opening
     a student lets owner/admin/teacher view/edit, and lets owner/admin
     additionally see admission status.
   - Parent shell: list of their own children in the sidebar, each linking
     straight to that child's profile/edit page (photo upload, info update)
     and its admission status.

4. "View as Parent" / "View as Student": owner/admin/teacher can open a
   student's profile with parent-level edit rights, restricted to students
   at their own school. Log who impersonated which profile and when (a
   simple ImpersonationLog model: actor, target, timestamp) rather than
   silently swapping role — treat this as a sensitive feature.

5. Admin-only "Add Parent" page: create a Parent profile and attach a
   Student in one flow, with a "View Profile" link into what that parent
   would see, for cases where the parent can't self-register.

Don't build the public marketing page in this pass — that's next.
```

---

Future Einzo



### Phase 5 — Public bilingual marketing page

```
Prereq: Phase 4 (portal frontend, auth, roles) merged.

Goal: the public, unauthenticated, bilingual marketing page per school.

1. Backend: extend School (or add a one-to-one SchoolPage model, your call)
   with logo, cover_photo, and bilingual content — either parallel *_bn/*_en
   fields for structured content (headline, about, activities) or a single
   content = JSONField() keyed by locale, consistent with the
   content = JSONField(default=dict, blank=True) pattern already used on
   ActivitySheet. State which you picked.
   Add an unauthenticated, read-only DRF endpoint per school (by slug) that
   serves this page's content — keep it separate from the authenticated
   portal API.

2. Frontend: in future_einzo_portal, a public route (e.g. /:schoolSlug)
   rendering the marketing page — cover photo, logo, school info,
   activities, a language toggle (Bangla/English, not two separate builds),
   and Signup ("Admit")/Login buttons top-right that deep-link into the
   scoped auth flow from Phase 4.

3. Owner/admin get an edit view for this content (cover photo/logo upload,
   bilingual text fields) gated the same way as the rest of the owner/
   admin-only portal screens from Phase 4.

4. Confirm the page is genuinely unauthenticated (no token required) and
   still scoped correctly — a visitor must never see another school's
   content from the wrong slug.
```