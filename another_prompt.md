Inside the current project root, create a folder `frontend/` (sibling to the existing `docs/` folder), and inside it create the app `future_einzo_app`. Scaffold a React + TypeScript frontend, built with Vite, for an offline-first education app called Future Einzo.

Path: frontend/future_einzo_app/

Requirements:
- Vite + React + TypeScript base project.
- vite-plugin-pwa configured with a service worker that caches the app shell for offline use, plus a web manifest (app name, icons placeholder, theme color).
- Dexie set up in src/db/ with a schema for Student, ActivitySheet, Answer, Skill, Report — mirroring the backend models (UUID id, updatedAt, isDeleted).
- A sync/ folder with a syncEngine.ts stub: a push function that sends queued local changes to POST /sync/push, and a pull function that calls GET /sync/pull?since=<timestamp> and writes results into Dexie. Use TanStack Query for data fetching/caching.
- An api/client.ts with a basic fetch/axios wrapper pointed at an env-configurable backend URL.
- Capacitor installed and initialized for Android (`@capacitor/core`, `@capacitor/android`, `@capacitor/camera` for future sheet scanning), with capacitor.config.ts set up to point at the built Vite output.
- Tailwind CSS configured for styling.
- Just the skeleton folders, config files, and placeholder pages/components (students, activity sheets, scanning, reports) — no real UI design yet.

After scaffolding, list the exact commands to run `npx cap add android` and build the APK.