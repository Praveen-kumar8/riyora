# RIYORA

**Every day matters.** RIYORA is a mobile-friendly date and habit tracker that runs in the browser and can be added to a phone's home screen.

[Open the app](https://praveen-kumar8.github.io/riyora/) · [Deployment status](https://github.com/Praveen-kumar8/riyora/actions/workflows/pages.yml)

## What it does

- Track elapsed time, countdowns, expiry dates, recurring events, durations, and habits.
- View upcoming dates on a dashboard and calendar; search, filter, and sort trackers.
- Log events, review history, and calculate the number of days between dates.
- Export and import a JSON backup. The app stores data locally in each browser.
- Reopen the installed web app offline after its first successful load.

RIYORA is a **progressive web app (PWA)**, not a native Android or iOS app. Open the live link in a mobile browser and use that browser's **Add to Home Screen** option to install a shortcut.

## Run locally

Install Node.js 20 or newer, then run:

```sh
npm run dev
```

Open <http://localhost:4173>. No account, API key, or environment variables are required.

```sh
npm test       # Date and storage tests
npm run build  # Verify assets and create the static dist/ package
```

The browser app uses plain JavaScript ES modules and CSS. `server.js` is a small local development server; GitHub Pages serves the static `dist/` package.

## Deployment

Pushes to `main` run the [GitHub Pages workflow](.github/workflows/pages.yml). It runs the tests, builds `dist/`, and publishes the site at <https://praveen-kumar8.github.io/riyora/>. In repository **Settings → Pages**, the build source should be **GitHub Actions**.

## Data and privacy

Tracker data is saved in the browser's `localStorage` on each device. There is no account or cross-device sync. Clearing browser storage can erase data, so export backups regularly. Private trackers are excluded from the default backup.

**Do not store sensitive medical or cycle information yet.** The current PIN hides private trackers in the interface but does not encrypt their stored data. The cycle mode is currently a private elapsed tracker, not a full cycle prediction feature.

Reminders are checked while the app is open. Background or mobile OS notifications are not implemented, so the app should not be relied on for critical reminders.

## Current scope

The core tracker, calendar, history, backup, and responsive interface are implemented. Secure encrypted storage, reliable background reminders, account sync, and native app store releases remain future work. Automated tests and phone-size browser checks have passed; real-device testing is still needed.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/` | Interface, date calculations, and local data store |
| `public/` | PWA manifest, service worker, and logo |
| `tests/` | Automated date and storage tests |
| `scripts/` | Build verification and development QA tools |
| `.github/workflows/pages.yml` | Automated GitHub Pages deployment |

No license has been added to this repository. All rights remain with the copyright holder unless a license is provided.
