# Media and Creative Arts Community — Dashboard app shell

An installable web app (PWA) launcher for the community dashboard.

## What this is

The dashboard itself lives in Google Apps Script, bound to the membership
responses spreadsheet. Apps Script serves user HTML inside a sandboxed iframe on
a Google-controlled page, so a web manifest and service worker cannot be
attached to it — which means Chrome will never offer to install it.

This repository is the missing piece: a tiny shell that **is** installable and
loads the dashboard inside itself. Installing it gives you an app icon, a splash
screen and a standalone window with no browser address bar.

## What is in here

| File | Purpose |
|---|---|
| `index.html` | The launcher. Asks once for the dashboard link, then loads it. |
| `manifest.webmanifest` | Makes the page installable (name, icons, standalone display). |
| `sw.js` | Service worker. Caches only the shell, never the dashboard data. |
| `icon-*.png` | App icons, including a maskable one for Android adaptive shapes. |

## No data lives here

This repository is public so that GitHub Pages can serve it on a free account.
That is safe: it contains **no member information, no spreadsheet, no calendar
data and no credentials.**

The dashboard link is typed in on first launch and stored in the browser's own
`localStorage` on that device only — it is never committed here. And the Apps
Script web app is deployed as *Only myself*, so even someone holding the link
sees a Google sign-in wall rather than any data.

## Installing on Android

1. Open the GitHub Pages URL for this repository in Chrome.
2. Menu (⋮) → **Install app** (or *Add to Home screen*).
3. Launch it from the home screen and paste the dashboard `/exec` link once.

## Known limitation

Google will not render its sign-in page inside a frame. While your Google
session is active the dashboard loads normally; once it expires the frame comes
back empty. The shell detects this and offers an **Open in browser** button —
sign in there once and return to the app.

## Updating

Edit the files and push. GitHub Pages redeploys automatically. The service
worker fetches from the network first, so a new shell is picked up on the next
launch without clearing any cache.
