Inside the current project root, create a folder `backend/` (sibling to the existing `docs/` folder), and inside it create the Django project `future_einzo_sys`. Scaffold a Django + Django REST Framework backend for an offline-sync education app called Future Einzo.

Path: backend/future_einzo_sys/

Requirements:
- Django project named `config`, with settings split into base.py, dev.py (SQLite), prod.py (PostgreSQL).
- Apps: `accounts` (teachers, schools, roles), `students`, `sheets` (activity sheets, answers, skills), `sync`, `reports`.
- Every syncable model (Student, ActivitySheet, Answer, Skill, Report) must have: a UUID primary key, an `updated_at` timestamp (auto_now), and an `is_deleted` boolean for soft deletes.
- In the `sync` app, build two DRF endpoints:
  1. POST /sync/push — accepts a batch of changed records from a client, upserts each by UUID, resolves conflicts with last-write-wins on `updated_at`.
  2. GET /sync/pull?since=<timestamp> — returns every record changed after that timestamp, across the syncable models.
- Token-based auth (DRF TokenAuthentication) for teachers.
- Django admin registered for all models.
- requirements/base.txt and requirements/dev.txt.
- A basic test for the push and pull endpoints (create, update, soft-delete round trip).

Just scaffold the structure and working code — no business logic for AI marking yet.