# SapphireIQ — Spotify Replica

A responsive Spotify-inspired music player built with React, Vite, CSS, and the HTML5 Audio API.

## Run locally
```bash
npm install
npm run dev
```

## Implemented modules
1. **Layout & navigation** — responsive sidebar, header, page shell, and mobile navigation.
2. **Playlist & track listing** — reusable playlist cards and track rows rendered from local data.
3. **Audio controls** — HTML5 audio playback, play/pause, next/previous, seeking, progress, and volume.
4. **Search & now playing** — live filtering and shared player state that remains mounted across views.

## Project structure
- `src/components` — Sidebar, Topbar, PlayerBar
- `src/context` — shared playback state and audio reference
- `src/data` — demo tracks and playlists
- `src/App.jsx` — views and application shell
- `src/styles.css` — responsive visual system

Demo audio URLs are provided for development. Use audio that you own or are licensed to distribute before production use.
