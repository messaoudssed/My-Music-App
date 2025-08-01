
---

## 📋 `spec.md`

```markdown
# Music Explorer App – Project Specification

## Overview

A lightweight, responsive web app that allows users to search for songs via the Deezer API and listen to 30-second previews.

## Functional Requirements

- [x] Accept user input for song/artist search
- [x] Fetch results using Deezer's Search API
- [x] Display list of matching songs with:
  - Title
  - Artist name
  - Album cover image
- [x] Play preview of selected song
- [x] Toggle between light and dark mode

## Technical Stack

- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **API**: Deezer public API via CORS proxy
- **Deployment**: GitHub Pages

## UI Components

- Search bar (input field)
- Song card (title, artist, cover, play button)
- Theme toggle
- Audio player element

## Limitations

- Only 30-second preview due to Deezer API limitations
- No user authentication or full song access
- CORS proxy needed to bypass browser restrictions

## Future Enhancements

- Replace proxy with backend server
- Enable full track access via Deezer OAuth
- Add playlist/favorites functionality
- Improve mobile UI and animations
