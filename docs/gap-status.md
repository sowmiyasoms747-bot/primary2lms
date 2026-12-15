# Gap report checklist

Status of every item in `ALS-Primary-gap-report.md` (14 Dec 2026). The README status table comes from this file.

**Status:**
- **Done:** built and covered by a passing test or a manual browser check.
- **Partial:** some of it is built; the rest is under *Still to do*.
- **To do:** not started.
- **Out of scope:** the gap report or the master prompt keeps it out of this frontend module.

## Changes to existing screens (C1–C17)

| # | Item | Status | Evidence / still to do |
|---|---|---|---|
| C1 | Branding: ALS, Ask Lumi | Done | Title, favicon, sidebar, mobile header, and the Ask Lumi pages (new "Ask Lumi" wooden sign made from the demo sign by `scripts/make-lumi-sign.mjs`; crumbs and headings say Ask Lumi / Lumi). The fox mascot is kept (open question 2). |
| C2 | No hard-coded demo data | Done | Every screen ported from the demo loads from the API: Home, Learning, Lessons, Quizzes, Exams, Assignments, Live, Achievements, Ask Lumi and Progress (overall, per subject, report by period, streak checklist, activity, insights, milestone). Subjects with no quizzes show "No quizzes yet"; a report with nothing marked shows an empty state, never demo figures. Notifications, Profile and Portfolio are new screens, still placeholders (M5–M7). |
| C3 | Subjects from enrolment and entitlement | Done | `GET /api/subjects` returns the school's package. School B has 3 subjects. Empty state: "No subjects yet". |
| C4 | Class-only leaderboard | Partial | Done: the Achievements leaderboard shows the class and section only (School and All Students tabs removed); names are first name + initial; opted-out classmates are left out by the API; the page links to the opt-out (e2e). Still to do: the opt-out switch on the Settings page. |
| C5 | Live through a provider | Done | The join API's `joinUrl` opens in a new tab with no opener; the demo's in-app room (screens 5–6: camera grid, screen-share, open chat) is removed; the get-ready screen says camera off and mic muted when joining; `public/mock-live-room.html` stands in for the provider; reminders are saved by the API (`tests/e2e/live.spec.ts`). |
| C6 | Quizzes from the server | Done | Questions, timing, scoring and history come from the API (`tests/e2e/quiz.spec.ts`). The `localStorage` history is gone. |
| C7 | Assignments upload, statuses, feedback | Done | Signed-URL upload with progress, cancel and retry; client checks for type, size and count (the server checks again); camera capture; To Do / In Review / Graded; marks, teacher feedback, answer review; one hand-in with an idempotency key (`tests/e2e/assignments.spec.ts`). The demo's "Try Again" is removed (one submission per assignment). |
| C8 | Real video player | Done | Native player or HLS.js; resume; `video.progress` every 12 s and on pause; the mock counts 90% watched as complete (`vertical-slice.spec.ts`). Note for the backend: count watched time, not the furthest position. |
| C9 | Server-side completion and unlocks | Done | `lesson.completed` events; the journey comes from the API; locked steps are refused with 409. |
| C10 | Certificates with QR and verify | Done | Each certificate shows a QR code and code linking to the public `/certificates/verify/:code` page (valid / revoked / not found); the PNG download includes the QR. The public page shows only first name + initial (e2e). |
| C11 | Virtual-only rewards | Done | Milestones and the next reward come from the API; no redeem, shop, coupon or exchange wording (checked in e2e). |
| C12 | XSS / `innerHTML` | Done | No `innerHTML` or `dangerouslySetInnerHTML` in `src`. Lumi answers go through `SafeMarkdown` (bold and lists only, every character a text node). e2e `ask-lumi.spec.ts` sends `<img src=x onerror=…>` and checks it shows as text and nothing runs. Answer pictures are a fixed enum of built-in art, never a URL or HTML. |
| C13 | Remove the fit-to-frame zoom | Partial | Done: the 5 zoom rules are removed. Still to do: a test at 200% browser zoom and the responsive visual checks. |
| C14 | Accessibility | Partial | Done: buttons and links, `aria-*` on journey, quiz and exam screens; reduced motion; sound off by default. Still to do: Settings (text size, read aloud) and a full WCAG pass. |
| C15 | Asset performance | Partial | Done: WebP/AVIF, kebab-case names, unused files left out. Still to do: the build size check (first load under 3 MB). The CDN belongs to deployment (Vite `base`). |
| C16 | Scoped CSS | Done | Styles sit under `.theme-primary`; auth pages use `.als-auth`. |
| C17 | Componentised module | Done | `apps/web/src/modules/student/primary`, one lazy route per view with nested routes per screen. The generated static Views, `legacy.ts` and `useScreen` are deleted; screens navigate by URL. |

## Missing features (M1–M16)

| # | Item | Status | Evidence / still to do |
|---|---|---|---|
| M1 | Login and routing | Done | School ID + Student ID + password; forced change before anything else; voluntary change from Profile; logout (confirm, server logout, all cached queries cleared); 401 after a failed refresh goes to `/login?expired=1` with a message; start-up while offline shows "You're offline / Try again" instead of logging the child out; band routing by `enrolledGrade`. e2e: `errors.spec.ts`, `account.spec.ts`. |
| M2 | Tenant and entitlement | Done | 403 for other-school data (e2e in several specs); expired school sees the paused screen on every route (e2e). |
| M3 | Native exams | Done | `tests/e2e/exams.spec.ts`. |
| M4 | Ask Lumi | Done (frontend) | Text; hold-to-talk voice (MediaRecorder → signed upload `lumi-audio`, transcript shown); photo (`lumi-image`, type/size checked); lesson sources linked; Listen (speech synthesis, also automatic when the Read aloud preference is on); 👍/👎 feedback; copy; daily cap (remaining count, 429 → friendly stop); flagged answers (teacher told by the server); "Ask my teacher" escalation; history with delete-all; practice, notes (download, save), study plan, insights. Voice/photo follow `me.features` and the build flags (School B has voice off). RAG and safety filtering are backend work; the mock imitates them. e2e: `ask-lumi.spec.ts` (7) and `ask-lumi-voice.spec.ts` (fake microphone). New contract endpoints: GET/DELETE `/api/ai/lumi/conversations[/:id]`, POST `/api/ai/lumi/feedback`, POST `/api/ai/lumi/notes/saved`. |
| M5 | Notifications | Done | Bell with unread count (sidebar and mobile header); list with All / New, open one → marks read and goes to its page; Mark all as read (new `POST /api/notifications/read-all`); empty states. e2e: `account.spec.ts`. |
| M6 | Profile and settings | Done | Profile (name, class, school, Student ID); settings saved through `PUT /api/me/preferences` and applied at once: sound (off by default), read aloud, less movement, leaderboard opt-out (C4), text size; change password; Add to home screen (when the browser offers it); log out. e2e: `account.spec.ts`. |
| M7 | Portfolio | Done | Portfolio: lessons, assignments (marks / in review) and certificates, grouped by class, read-only; reached from Progress. Contract: each item carries `grade`. e2e: `account.spec.ts`. |
| M8 | Bookmarks and resume | Done | Bookmark button; Continue learning row; video resume (e2e). |
| M9 | Teacher-assigned work | Done | Due work on Home and the Assignments pages come from `GET /api/assignments/mine`. |
| M10 | Approved recordings only | Done | Only sessions with a `recordingId` (teacher-approved) can be watched; others show "Recording not shared yet". Plays from the API URL in a native `<video>` with controls (e2e). |
| M11 | Learning events | Partial | The client sends `lesson.completed` and `video.progress`. The server derives `attempt.submitted` and `xp.awarded` from submit calls; the frontend never sends XP. Still to do: document this in `docs/api-contract.md`. |
| M12 | States on every screen | Done | Every screen has loading, empty, error (offline / 403 / 404 / 5xx with Try again) states from `components/QueryState`. e2e: `errors.spec.ts` covers 401, expired school, forced change, Class 6, offline, 5xx and unknown pages. |
| M13 | PWA | Done | `public/manifest.webmanifest` (standalone, theme colour, 192/512/maskable icons from `scripts/make-pwa-icons.mjs`); Workbox service worker registered in live mode only (MSW owns the scope in mock mode). Precache = app shell (JS, CSS, HTML, fonts, manifest, icons); built theme art cached on first view; `/api`, uploads, videos and the mock layer are never cached. A live build also drops the mock files copied from `public/`. Install prompt on Profile. `npm run build:live && npm run pwa:check`: all 9 checks pass (SW active, manifest, icons, nothing private cached, shell opens offline). |
| M14 | Mobile offline downloads | Out of scope | Flutter app only. |
| M15 | Promotion to Class 6 | Done | A Class 6 student goes to the Middle placeholder, which lists their Primary work (Class 5 lessons and marked assignments) read-only from the Portfolio API (e2e). |
| M16 | Tests | Partial | 6 Playwright e2e tests pass. Still to do: Vitest units, automated visual regression, access-denial for another student, error states. |

## Open questions: defaults used until confirmed

| # | Question | Default in this build |
|---|---|---|
| 2 | Fox or hedgehog | Fox kept (blueprint: "retain mascot"). |
| 3 | Frontend stack | React 18 + TypeScript + Vite, as the master prompt says. |
| 4 | Live provider | Provider-neutral `joinUrl` opened in a new tab; no in-app SDK. |
| 5 | Ask Lumi settings | Voice and photo behind the `lumiVoice` and `lumiPhoto` flags from the session; daily cap from the API. |
| 6 | Leaderboard policy | Class-only, first name + initial, ranks shown, with opt-out. |
| 7 | Subjects per board | Mock School A includes Tamil and Art & Craft; School B does not. The real list comes from the package API. |
