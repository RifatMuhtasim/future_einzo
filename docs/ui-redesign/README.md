# Portal redesign (branch `ui/portal-redesign`)

Audit: [AUDIT.md](AUDIT.md). Screenshots: [`before/`](before) and [`after/`](after) (same file names:
`home-<school>-<lang>-<width>.png`, `login-*`, `shared-find-*`, `shared-home-*`, `staff-owner-*`,
`parent-*`, at 375 / 768 / 1280 px, Bangla and English). Lighthouse: [`lighthouse/`](lighthouse).

## What changed

**Design system** (`frontend/future_einzo_portal/src/index.css`, `src/components/ui/`)
- Tokens as CSS variables in Tailwind v4 `@theme`: type scale, 4px spacing, radius, soft shadows,
  breakpoints, a calm teal primary (`brand-*`), a warm `sun-*` highlight, warm paper neutrals
  (`canvas`, `surface`, `line`, `ink`), status colours, and `--color-accent`. Every pair used for
  text passes WCAG AA.
- Per-school accent: `content.theme.accent` re-themes a page via `accentStyle()` (`src/theme/accent.ts`),
  which darkens a too-light colour until white text on it reaches 4.5:1. `accent-soft/-muted/-strong`
  follow it automatically (`@theme inline` + `color-mix`).
- Fonts: self-hosted Inter + Noto Sans Bengali variable woff2 (`@fontsource-variable/*`), split by
  `unicode-range`, so an English page never downloads the Bengali file. `:lang(bn)` gets more line height.
- Components: `Button` / `ButtonLink` / `ButtonAnchor`, `Input` (password show/hide), `Textarea`,
  `Select`, `Checkbox`, `Field`, `Card` / `CardHeader`, `Badge` / `StatusBadge`, `Avatar`, `Table`
  (collapses to labelled cards under 640px), `Modal` + `ConfirmDialog` (native `<dialog>`), `Toast`
  (`useToast`), `Skeleton*` / `LoadingState`, `EmptyState`, `ErrorState`, `FormError`, `PageHeader`,
  `LanguageSwitch`.
- Accessibility: visible 3px focus ring in the school colour, skip links, `aria-current`-style nav,
  labelled controls with hints/errors in `aria-describedby`, toasts in live regions, focus moved to
  the page on navigation, `prefers-reduced-motion` respected, 44px touch targets.
- i18n: the whole portal is bilingual through `useI18n()` (`src/i18n/`). The Bangla dictionary must
  match the English one's shape (TypeScript enforces it). The choice is stored per browser and sets
  `<html lang>`. Dates and numbers use Bangla digits in Bangla.

**Public school homepage** (`src/pages/public/SchoolHome.tsx`, `src/pages/public/home/`)
Sticky header → hero → about/mission/welcome → programs and classes → how learning works →
highlights → gallery (lightbox) → notices → admission steps → FAQ → contact → footer. Every
section is hidden when empty; each text falls back to the other language on its own
(`buildHomeView()` in `home/content.ts`). The footer's "Teacher login" and "Parent login" come from
`useTenantPaths()` (`/login?as=staff` on a school domain, `/<slug>/login?as=staff` on the shared
host). Title, meta description and Open Graph tags are set per school (`useSeo`). Phones get a
sticky "Apply for admission" bar.

**App** — `ShellFrame` (sidebar on desktop, bottom tab bar on phones, header with school
logo/name, language and account menu), driven by `STAFF_NAV` / `PARENT_NAV` in `src/nav.ts`. New
staff **Overview** dashboard (now the staff landing page). Students table, admissions queue (tabs,
confirm dialog with note, toasts), add-parent (inline validation, copy one-time password), student
and child profiles (admission timeline), profile, login/signup (split layout, inline validation;
sign-in errors stay generic), school search.

**Performance** — signed-in screens, login, signup and the school search are lazy chunks; the
public page request starts in parallel with the host lookup (`src/tenant/warmup.ts`); an inline
loading shell in `index.html` paints before the JS arrives; `preconnect` to the API.

## Bundle size (portal, `npm run build`)

| | Before | After |
|---|---|---|
| JS loaded by the public homepage | 405.8 KB (127.0 KB gzip), everything | 463.8 KB (145.4 KB gzip) |
| JS for signed-in screens | in the main bundle | ~75 KB in lazy chunks, loaded only after sign-in |
| CSS | 28.1 KB (6.1 KB gzip) | 56.8 KB (10.7 KB gzip) |
| Fonts | none (device fonts) | Inter latin 48 KB; Noto Sans Bengali 108 KB, only on Bangla pages |

The main chunk grew by about 18 KB gzip: the bilingual dictionary (25 KB raw), the richer homepage
and icons (lucide, tree-shaken). React DOM, axios, React Router and React Query are unchanged and
make up about 340 KB of the 464 KB.

## Lighthouse (school homepage, production build, `/sunrise-kg`)

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile (slow 4G, 4× CPU) | 93 | 100 | 96 | 100 |
| Desktop | 100 | 100 | 96 | 100 |

Mobile: FCP 1.7 s, LCP 3.1 s, TBT 0 ms, CLS 0. Measured with gzip on (production's Caddy has
`encode zstd gzip`); with `vite preview`, which does not compress, mobile performance is 89. Best
practices is 96 because an unregistered host logs the expected 404 from `resolve-domain`.

## `SchoolPage.content` schema

All keys are optional; pages saved before still validate and render (`accounts/page_content.py`).

```jsonc
{
  "theme":   { "accent": "#0f766e" },               // any #rrggbb; empty = default
  "grades":  ["play", "nursery", "class_1"],          // GRADE_LEVELS values
  "contact": { "phone": "...", "email": "...", "map_url": "https://..." },
  "social":  [{ "network": "facebook|youtube|instagram|x|linkedin|tiktok|whatsapp|website", "url": "https://..." }],
  "bn": {                                              // and "en", same shape
    "headline": "", "tagline": "", "about": "", "mission": "",
    "welcome":   { "name": "", "role": "", "message": "" },
    "activities": [{ "title": "", "description": "" }],   // shown as Programs (max 12)
    "learning":  "",                                     // replaces the standard intro
    "stats":     [{ "value": "240", "label": "Students" }],          // max 6
    "notices":   [{ "title": "", "body": "", "date": "YYYY-MM-DD" }], // max 20
    "admission": { "intro": "", "steps": [""], "documents": [""] },  // max 8 / 12
    "faq":       [{ "question": "", "answer": "" }],                 // max 20
    "address": "", "hours": ""
  }
}
```

Links must be http(s) (checked by the API and again before rendering). Gallery photos are a new
model, `accounts.SchoolPhoto` (migration `0007_schoolphoto`): 5 MB cap, Pillow-verified, an
EXIF-free 800px WebP thumbnail generated on upload, bilingual captions and an order. API:
`GET/POST /api/admin/school-page/photos/`, `PATCH/DELETE /api/admin/school-page/photos/<id>/`
(owner/admin, own school only). The public page payload gains `gallery`.

## Editing each section (owner/admin → School page)

- **Branding tab:** web addresses (read-only), logo, cover photo, school colour (live preview of
  the colour actually used), classes taught.
- **Page content tab:** choose বাংলা or English, then edit the headline and tagline, about and
  mission, welcome message, programs, the optional "how learning works" text, highlights, notices,
  admission steps and what to bring, FAQ, and address and opening hours. Lists can be added to,
  reordered and removed. Blank rows are dropped on save. A sticky bar says when there are unsaved
  changes.
- **Contact tab:** phone, email, map link, social links.
- **Gallery tab:** upload (several at once), edit captions in both languages (saved when you leave
  the field), reorder, delete (with confirmation). Changes apply immediately.

## Left out, or needs your decision

1. **"How learning works" is always shown**, with platform copy unless the school writes its own.
   It describes the product every school uses. Say if schools should be able to hide it.
2. **Cover photo and logo are served as uploaded** (up to 5 MB). Gallery photos get thumbnails;
   the cover does not yet. A resized cover would help mobile LCP on real photos.
3. **Gallery originals keep their EXIF data** (possibly GPS). Thumbnails strip it, and the original
   is only opened in the lightbox. Re-encoding originals on upload would remove it.
4. **Meta/Open Graph tags are set by JavaScript.** Google runs JS, but Facebook and WhatsApp link
   previews do not, so they show the generic `index.html` tags. Per-school previews need the server
   (or Caddy) to inject tags, or prerendering.
5. **Brand icons for social links:** lucide 1.x has none, so links are labelled text pills rather
   than drawn logos.
6. **Staff landing page changed** from Students to the new Overview (`useTenantPaths().landing`).
7. The offline teacher app (`future_einzo_app`) and `frontend/shared/` are untouched.
8. The backend suite ran on SQLite; the PostgreSQL leg (`--settings=config.settings.ci`) was not
   run locally for this change. The one migration only creates a table.
