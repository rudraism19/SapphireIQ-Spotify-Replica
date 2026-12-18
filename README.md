# SapphireIQ — Spotify Replica

**Student:** Rudra Bhullar  
**Domain:** Frontend  
**Project type:** Educational music-player interface

## Overview

A responsive Spotify-inspired music player built with React, Vite, CSS and the browser's HTML5 Audio API. It demonstrates reusable interface components, shared player state, playlist navigation, local catalogue search and audio controls. It is an independent educational project and is not affiliated with Spotify.

## Tech stack

- React 18, Vite 6, JavaScript (ES modules) and CSS
- Lucide React icons
- HTML5 Audio API
- GitHub Actions / GitHub Pages deployment workflow

## Features implemented

- Responsive sidebar, top bar and mobile navigation
- Playlist cards and track listing generated from local data
- Playlist detail view and liked-songs view
- Search by track, artist, album or mood
- Shared player state using React Context
- Audio play/pause, next/previous, seeking, progress and volume controls
- Responsive player bar

## Project structure

```text
.
├── .github/workflows/
│   ├── ci.yml
│   └── deploy.yml
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── components/
    ├── context/
    ├── data/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Getting started

Prerequisites: Node.js 20.19+ or 22.12+, and npm.

```bash
git clone https://github.com/rudraism19/SapphireIQ-Spotify-Replica.git
cd SapphireIQ-Spotify-Replica
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build, lint and preview

```bash
npm run lint
npm run build
npm run preview
```

## Module breakdown

1. **Layout and navigation:** responsive sidebar, header, application shell and mobile menu.
2. **Playlist and track listing:** reusable playlist cards, track rows and playlist view backed by local data.
3. **Audio controls:** HTML5 audio playback, play/pause, next/previous, seeking, progress and volume.
4. **Search and now playing:** live catalogue filtering and shared player state that persists while changing views.

## Environment variables

No environment variables are currently required.

## API reference

Not applicable. The application uses local demonstration data and browser audio playback; it does not expose a REST API.

## Tests and quality checks

No automated unit or browser tests are currently included. GitHub Actions runs lint and production build checks. Manually verify playback, track changes, search empty states, playlist navigation, keyboard interaction and responsive layout at 375px, 768px and desktop widths.

## Deployment

The repository includes a GitHub Pages deployment workflow. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source. Push to `main` or run the deployment workflow manually.

**Live URL:** https://rudraism19.github.io/SapphireIQ-Spotify-Replica/ (GitHub Actions deployment succeeded on 18 December 2026; verify in a browser before submission).

## Screenshots

Screenshots are not currently stored in this repository. Add genuine screenshots of the running application at mobile, tablet and desktop widths before final submission.

## Known limitations

- The catalogue is local demonstration data; there is no Spotify account integration, streaming catalogue API or user authentication.
- Demo audio URLs are external sample audio and may be unavailable or change. Use only audio you own or are licensed to distribute.
- Like, shuffle, repeat, queue and several decorative controls may be visual-only; verify and implement them before claiming them as working features.
- No automated test suite is included.

## Attribution

Spotify is a trademark of Spotify AB. This independent educational project is not affiliated with, endorsed by or sponsored by Spotify.
