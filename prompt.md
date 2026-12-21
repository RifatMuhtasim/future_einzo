## Goal
Redesign the Future Einzo portal (`frontend/future_einzo_portal/`) so it looks and feels like a professional, production-grade product. The current UI looks unfinished. I want a consistent design system, a much richer public school homepage, and a polished experience for every role (owner, admin, teacher, parent). The audience is schools and parents in Bangladesh, so it must work well on cheap phones and slow networks, in both Bangla and English.

## Step 1: Audit before changing anything
Read the code first and give me a short written audit before you edit:
- Read `src/nav.ts`, `StaffShell`, `ParentShell`, the public school page, `FindSchool`, the login and signup screens, and every page under `/app`.
- Read `src/tenant/useTenant.ts`, `HostGate` and `TenantProvider`, so you understand how a school is resolved from the host or from `/:schoolSlug`.
- Read `accounts/page_content.py`, the `SchoolPage` model and the `/api/public/schools/<slug>/page/` and `/api/admin/school-page/` endpoints, so you know exactly what the public page can store today.
- List the concrete UI/UX problems you find: inconsistent spacing, type, colour and buttons, missing loading/empty/error states, weak mobile layout, accessibility gaps, hard-coded strings and so on.
- Propose the design direction and the list of changes. Then implement it without waiting for approval unless something is genuinely ambiguous.

## Step 2: Design system
- Create design tokens (colour, type scale, spacing, radius, shadow, breakpoints) as CSS variables, plus a small set of reusable components: Button, Input, Select, Card, Badge, Table, Modal, Toast, Skeleton, EmptyState, ErrorState, PageHeader.
- Choose a calm, trustworthy, child-friendly palette. Each school must be able to carry its own accent colour and logo. Add an optional `theme.accent` to the school page content, with a safe default.
- Use a font stack that renders Bangla well (for example Noto Sans Bengali plus a clean Latin sans). Make sure Bangla and English both look right. Self-host fonts or use system fallbacks so pages stay fast on slow networks.
- Add visible focus states, WCAG AA contrast, keyboard navigation, correct labels and ARIA, and respect `prefers-reduced-motion`.
- Every data view must have loading (skeleton), empty, error and success states.

## Step 3: Public school homepage (highest priority)
Make each school's homepage feel like a real school website, driven by the school's own content. Sections, in order, all optional so existing pages never break:
1. Sticky header: logo, school name, section links, language switcher (বাংলা / English), and a clear "Apply for admission" button.
2. Hero: cover photo, tagline, and two calls to action (apply for admission, contact us).
3. About / mission and a short welcome message from the principal or owner.
4. Programs and grade levels (use `GRADE_LEVELS` from `@future-einzo/shared`).
5. How learning works here: a short explanation of the paper-first, no-device approach (print, pencil, scan, AI marks) in simple parent-friendly language.
6. Highlights or stats (students, teachers, years).
7. Gallery of photos.
8. Notices and news.
9. Admission steps (how to apply, what to bring) with a call to action.
10. FAQ (accordion).
11. Contact: address, phone, email, opening hours, and a map link.
12. Footer: school logo and name, quick links, contact details, social links, copyright, and a clearly visible "Teacher login" link, plus a "Parent login" link next to it. Both links must be built with `useTenantPaths()`, so they work on a school's own domain (`/login`) and on the shared host (`/:schoolSlug/login`). Never hand-build `/${slug}/...`. The footer must look good on mobile.

Content and data rules:
- Extend the `SchoolPage.content` JSON (keyed by locale) with new optional sections. Update `accounts/page_content.py` validation, the serializers, the admin editing screen at `/api/admin/school-page/` and its frontend editor, and the tests together. Old saved pages must still validate and render, and any section that is missing or empty must be hidden.
- Keep Bangla and English fully bilingual, and fall back gracefully when one locale is missing.
- Uploads keep the existing rules (5 MB cap, Pillow-verified images). Use responsive images with `loading="lazy"` and width/height set, to avoid layout shift.
- Set page title, meta description and Open Graph tags per school.

## Step 4: App experience
- Redesign `StaffShell` and `ParentShell`: a clean sidebar on desktop, a bottom or drawer navigation on mobile, a header with the school name and a user menu. Menus stay driven by `src/nav.ts`.
- Polish login, signup, admissions and student screens, and the teacher, admin, owner and parent dashboards: clear hierarchy, readable tables that collapse well on mobile, proper forms with inline validation, confirm dialogs for destructive actions, and toasts for results.
- Keep sign-in errors generic as they are now. Do not leak which field was wrong.

## Hard constraints (do not break these)
- Do not touch the tenancy, auth or sync contracts. Read the "School domains", "Tenancy and identity" and "Sync architecture" parts of CLAUDE.md and keep them intact. Never test `school.mode` directly in views.
- Keep `frontend/shared/` as the single source for domain vocabulary. If you change any value there, change the Django choices too, because `students.tests.FrontendContractTests` checks both.
- Do not add heavy UI frameworks. Prefer plain CSS or CSS modules and small dependencies. Keep the bundle small, and check the build size before and after.
- Do not change the offline teacher app (`future_einzo_app`) behaviour. Only touch it if shared styling is needed.
- No new secrets in the frontend. `VITE_*` values are public.

## Verification (required before you say it is done)
1. From `frontend/`: `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` must all pass. Add or update vitest tests for new behaviour, for example footer teacher-login link resolution on both a registered host and the shared host, missing optional sections, and locale fallback.
2. From `backend/future_einzo_sys/`: `python manage.py test`, `python manage.py makemigrations --check --dry-run` and `ruff check .` must pass.
3. Run `python manage.py seed_demo` and start the backend and portal. Open the three demo schools (`localhost:5100`, `5101`, `5102`) and the shared host. Take screenshots at 375px, 768px and 1280px widths for: the school homepage (top to footer), login, a staff dashboard and a parent dashboard. Check both languages. Click the footer Teacher login link and confirm it lands on the right school's login.
4. Run a Lighthouse pass on the school homepage (performance, accessibility, SEO) and fix anything below 90.

## Deliverables
- The implemented changes, in small logical commits on a branch (not main).
- A short summary: what changed, new components, the new `SchoolPage.content` schema, any migrations, and how to edit each new homepage section.
- Before/after screenshots and the Lighthouse results.
- A list of anything you deliberately left out or that needs my decision.

Work in phases (audit, design system, homepage, app shell, polish, verification), and report briefly when each phase is done.