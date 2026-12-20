# Portal UI/UX audit (before the redesign)

Scope read: `src/nav.ts`, `StaffShell`, `ParentShell`, `AppShell`, `SchoolHome`, `FindSchool`,
`LoginPage`, `SignupPage`, `AuthLayout`, every page under `/app`, `StudentProfileEditor`,
`components/ui.tsx`, `tenant/*` (`HostGate`, `DomainTenant`/`PathTenant`, `TenantProvider`,
`useTenantPaths`), `i18n/strings.ts`, and on the backend `accounts/page_content.py`, `SchoolPage`,
`SchoolPageSerializer`, `PublicSchoolPageSerializer`, `PublicSchoolPageView`, `SchoolPageEditView`
and `SchoolPageTests`. Screenshots of the starting point are in `before/`.

## How tenancy works (kept intact)
`HostGate` asks `/api/public/resolve-domain/?host=` once. A registered host mounts the school
routes at `/` (`DomainTenant`, base `''`); otherwise the shared host mounts `FindSchool` at `/`
and the same routes under `/:schoolSlug` (`PathTenant`, base `/<slug>`). Every link must come
from `useTenantPaths()`. The redesign only adds links through that hook.

## What the public page can store today
`SchoolPage`: `logo`, `cover_photo` (5 MB, Pillow-verified), `content` JSON keyed by locale
(`bn`, `en`), each with only `headline` (200), `about` (5000) and `activities[]` (12 ×
title 120 / description 500). Any other key, including a non-locale top-level key, is
rejected. The public endpoint returns `school{name,slug,mode,address}`, `domain`, `logo`,
`cover_photo`, `content`.

## Problems found

**Visual consistency**
- No design tokens beyond a few brand colours. Spacing, radius, type sizes and colours are
  ad-hoc Tailwind classes repeated per page (e.g. three different "secondary button" link
  styles hand-written in `SchoolHome`, `StudentDetailPage`, `SchoolPageEditor`).
- Links styled as buttons are re-implemented in place instead of using `Button`.
- Two unrelated visual languages: staff shell is dark slate, parent shell is amber; neither
  matches the public page.
- Font stack names Inter/Noto Sans Bengali but neither is loaded, so rendering depends on the
  device; Bangla gets the same line-height as Latin and conjuncts look cramped.

**States**
- Loading is a spinner everywhere (no skeletons); the whole page jumps when data arrives.
- Success feedback is a small inline "Saved." that is easy to miss; there are no toasts.
- Rejecting an admission is one click with no confirmation.
- The parent sidebar shows "Loading…"/"Could not load" as bare text.

**Mobile**
- Staff mobile menu is a "Menu" text toggle that pushes the page down; no bottom nav.
- The students table scrolls sideways on a 375px phone (`min-w-[32rem]`), cutting off columns
  (see `before/staff-owner-en-375.png`).
- Public header crams language toggle + two buttons; they wrap badly at 375px.

**Accessibility**
- `Spinner` has `role="status"` inside buttons, so screen readers announce "Loading" twice.
- Language toggle and nav have no "current page" (`aria-current`) styling beyond colour.
- File inputs in the page editor are unstyled native inputs; the photo "label buttons" have no
  visible focus ring.
- No skip link; no `<html lang>` switch when the visitor changes language.
- No `prefers-reduced-motion` handling.

**Content and i18n**
- Only the public page is bilingual (11 strings). Login, signup, the shells and every app page
  are English-only hard-coded strings, although parents are the main Bangla audience.
- Status labels, error messages and grade labels are hard-coded English.
- `StudentsPage` shows the raw `grade_level` value instead of its label.

**Public homepage**
- Only hero headline, about, activities and an address line. No admission call to action,
  contact details, FAQ, gallery, notices, footer or staff/parent login links in the footer.
- No per-school accent colour; no meta description or Open Graph tags.
- The whole app (staff screens included) ships in one 406 KB JS bundle to every visitor.

## Direction
Calm, trustworthy, child-friendly: warm off-white surfaces, a deep teal primary (each school
can override with its own accent), a soft sun-yellow highlight, rounded cards, generous spacing,
large touch targets. One token set (CSS variables in `index.css`) drives a small component
library; both shells and the public page share it. Self-hosted Noto Sans Bengali + Inter with
`unicode-range` so only the glyphs a page uses are fetched. Whole portal bilingual through one
`useI18n()` dictionary. Staff/parent screens are lazy-loaded so the public page stays light.

## Planned changes
1. Tokens + components: Button (and ButtonLink), Input, Textarea, Select, Checkbox, Card,
   Badge, Table (collapses to cards on phones), Modal + ConfirmDialog, Toast, Skeleton,
   EmptyState, ErrorState, PageHeader, Avatar.
2. `SchoolPage.content` gains optional sections (theme accent, tagline, mission, welcome,
   grades, stats, notices, admission steps, FAQ, contact, social, opening hours); a gallery
   model for uploaded photos. Validation, serializers, editor and tests updated together.
3. Public homepage rebuilt with all 12 sections, each hidden when empty; footer staff/parent
   login links from `useTenantPaths()`.
4. New shells (sidebar on desktop, bottom nav on mobile, header with user menu), dashboards for
   staff and parents, polished forms/tables/admissions with confirm dialogs and toasts.
