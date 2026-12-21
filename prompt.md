# Task: Add school selection, sign-in (and sign-up if supported) to `future_einzo_app`

Read `CLAUDE.md` at the repo root first. Work only in `frontend/future_einzo_app/` (and `frontend/shared/` if something genuinely belongs in both apps). Do not change the backend unless a required endpoint is missing; if it is, stop and tell me before changing it.

## Goal
Teachers, admins and owners can sign in to the offline app so sync works. Parents cannot use this app. The school is chosen once, remembered on the device, and shown in the top-right corner.

## Behaviour

### 1. Remembered school (top-right corner)
- Store the chosen school (slug, display name) in `localStorage`. Use a clearly named key, for example `einzo_app_school`.
- The top-right corner of the app header always shows the school name once one is chosen.
- Clicking it opens a small menu with **Change school / Remove school**.
- Removing the school clears the saved school AND signs the user out (clears the token), then returns to the school selection step.
- If a user is signed in and removes the school, warn first if there are unsynced changes in the outbox. Do not silently lose queued work. Offer: cancel, or sync first.

### 2. First-time flow (no saved school)
- Show a **Select your school** screen: a search box that looks up schools by name. Find out how the portal's `FindSchool` does the lookup (see `frontend/future_einzo_portal`, and the public endpoints under `/api/public/`) and reuse the same endpoint. Do not invent a new one.
- Selecting a school saves it (see 1) and moves to the sign-in screen.
- Show a clear error for an unknown name and for no connection. School lookup needs internet once.

### 3. Sign-in screen (school already saved)
- Fields: **email or phone number**, and **password**. No school field, because the school is already chosen.
- Submit calls the existing `login(school, identifier, password)` in `src/api/client.ts` with the saved school's slug. Store the token the way the shared client already does.
- The backend returns one generic error for a bad login, and logins are throttled. Show that message as-is and handle a 429 (too many attempts) with a friendly wait message.
- Allowed roles: teacher, admin, owner. If the account is a **parent**, do not keep the session: clear the token and show "Parents: please use your school's portal", with a link to the school's portal address if one is available (see `primary_domain()` / the `domain` field in the public page payload).
- After a successful sign-in, go to Home and start a sync.

### 4. Sign-up
- First check whether the backend allows staff (teacher/admin/owner) to sign up (`accounts` signup view and serializer). Report what you find.
- If signup is parent-only or invite-only: do NOT build a staff sign-up form. On the sign-in screen add a short line: "No account? Ask your school admin."
- If staff sign-up is supported: build it with the same saved-school behaviour (no school field), name, email or phone, and password, with the same error handling.

### 5. Session handling
- Protect all existing routes (Home, Students, Sheets, Scan, Reports): signed-out users see the school/sign-in flow instead.
- Add a **Sign out** action next to the school name. Signing out keeps the saved school but clears the token. The next sign-in then asks only for email/phone and password.
- On any 401 from the API, clear the token and show the sign-in screen with a short "Please sign in again" message. A network failure or offline state must NEVER sign the user out (see the existing behaviour and tests in `src/sync` and the shared HTTP client).
- The token lasts 30 days. A returning signed-in user opens straight to Home, even offline.

### 6. UI
- Use the app's existing Tailwind styling. Small screens first: big touch targets, single column, readable text.
- Every user-visible string must be easy to translate. If the app has no i18n yet, put strings in one `strings.ts` with `en` and `bn` objects of identical shape, and provide Bangla text for each.
- Show loading states for the school search and the sign-in submit.

## Constraints
- Do not break the sync invariants in `CLAUDE.md`: snake_case on the wire through `toServer()`/`fromServer()`, `isDeleted` is not a Dexie index, and no hard deletes.
- Never log or display the password. Never put it in a URL.
- Keep the change minimal and consistent with the existing code. No new dependencies unless clearly needed; say why if you add one.

## Tests (vitest, as in the existing suites)
- Saving, loading and removing the school; removing it also clears the token.
- Sign-in sends the saved school's slug plus the identifier and password.
- A parent account is rejected and the token is cleared.
- A 401 signs the user out; a network error does not.
- Routes are blocked when signed out and open when signed in.
- Remove-school warns when the outbox has pending changes.

## Verify before saying it is done
From `frontend/` run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Then run the backend (`python manage.py seed_demo`) and the app (`npm run dev --workspace future_einzo_app`), and test in a browser:
1. Select "Sunrise Kindergarten", then sign in as `teacher@sunrise-kg.example` (password in `seed_demo.py`).
2. Confirm sync runs and the school name shows top-right.
3. Sign out, and confirm the next sign-in does not ask for the school.
4. Remove the school, and confirm you are asked to choose again.
5. Try a parent account (`parent@sunrise-kg.example`) and confirm it is refused.
6. Go offline and confirm a signed-in user is not logged out.

Report what you changed, what you tested, and anything you could not verify.