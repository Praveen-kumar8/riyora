# RIYORA

RIYORA is a local-first, installable web application built from the supplied product specifications. The supplied logo is copied unchanged to `public/assets/riyora-logo.png`.

## Architecture and phase plan

| Phase | Modules | State |
| --- | --- | --- |
| 1A | Date engine, persistent tracker store, design system, automated date tests | Implemented |
| 1B | Onboarding, tracker CRUD, search/filter/sort, history, dashboard, calendar, date calculator, backup | Implemented with limits below |
| 1C | Reliable background reminders, encrypted private cycle store, secure PIN/biometrics, full recurrence and habit schedules, accessibility/device QA | Outstanding |
| 2 | Account/sync, vault, expenses, family, widgets | Deferred |
| 3 | AI/OCR, integrations, business features | Deferred |

The stack is dependency-free browser ES modules plus a small Node HTTP server. This substitutes for the specification's proposed Flutter stack because Flutter/Dart is not installed in this environment. The app can be installed as a PWA and works offline after its first successful load. It is not an Android/iOS native release.

## Repository

- `src/dates.js`: calendar date calculations, recurrence, status and streaks
- `src/store.js`: local persistence and JSON backup/import
- `src/main.js`: screens, actions and reminder inbox
- `src/style.css`: responsive Rose & Ivory theme
- `public/sw.js`: offline cache
- `tests/`: automated date tests
- `server.js`: local server with restrictive browser headers

## Run

Install Node.js 20 or later. In this directory:

```sh
npm run dev
```

Open `http://localhost:4173`. Run `npm test` for the date tests and `npm run build` to verify deployable source assets. There is no compilation step. For deployment, serve `index.html`, `src/`, and `public/` over HTTPS, mapping `public/sw.js` to `/sw.js`, `public/manifest.webmanifest` to `/manifest.webmanifest`, and `public/assets/` to `/assets/`. Configure your host to return `index.html` at `/`. No environment variables or credentials are needed.

## GitHub Pages

The Pages workflow in `.github/workflows/pages.yml` tests and packages the app whenever `main` is pushed. In the repository's **Settings → Pages**, choose **GitHub Actions** as the build source. The workflow publishes the `dist/` package, which supports a repository URL such as `https://USERNAME.github.io/riyora/`. No server is required for Pages.

## Data and privacy limits

Trackers and history persist in browser `localStorage`. The PIN only hides private trackers in the interface; it does **not** encrypt them. Browser users, extensions, or anyone with device storage access can read them. Do not enter sensitive cycle or medical data until encrypted storage is implemented. Private trackers are excluded from the default backup and public dashboard. The cycle mode currently behaves as a private elapsed tracker; period end dates, interval estimates, and a separate protected store are outstanding.

Reminders create a local inbox entry when the app is opened or running. Browser notifications require permission and an open app. Background delivery, quiet hours, snooze, milestone reminders, and mobile OS notification integration are outstanding. Browser storage can be cleared by the user or browser; export backups regularly. Import merges by UUID and does not overwrite existing tracker IDs.

## Acceptance mapping

| Requirement | Verification |
| --- | --- |
| Calendar day arithmetic, leap years, month ends, due states, recurrence, streak | `npm test` |
| Source assets and syntax | `npm run build`, `node --check src/main.js` |
| Mobile tracker creation and log on insecure LAN HTTP | `node scripts/smoke-mobile.js` passed in headless Edge |
| Mobile screen overflow at 320, 375 and 430 px with enlarged text | `node scripts/capture-mobile.js` passed in headless Edge |
| CRUD, restart persistence, undo, backup, screen readers | Additional manual device QA required |
| Offline reopen | Manual browser QA required after first online load |
| Real-device notifications, secure private data, accessibility, Android/iOS builds | Outstanding |

## Launch decisions

The owner must approve platform and hosting, authentication, privacy/retention policy, pricing, app store accounts, trademark/domain clearance, Segoe UI licensing, final icon export, and whether cloud wellness sync will be offered. No cloud services or analytics are configured.

## Mobile QA note

The headless Edge scripts require a browser debugging endpoint on port 9223; they are development tools, not part of the deployed app. Visual screenshots are saved in `.qa/`. The responsive calendar uses compact event markers on phones and a full event agenda beneath the grid. Back navigation, tracker creation, and event logging were checked on phone-sized browser emulation. This evidence does not replace testing on real Android devices.
