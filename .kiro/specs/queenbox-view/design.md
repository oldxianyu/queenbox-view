# Design — Queenbox_view

## Overview

Queenbox_view is a single-page static web app. Three files do all the work: `index.html` (structure),
`style.css` (vintage styling), `app.js` (behaviour, plain JavaScript, no framework, no build step).
There is no backend, no database, and no network call. All state lives in the browser.

## Architecture

```
index.html  — box, viewer stage, reel strip, note card, about section
style.css   — vintage palette, lid animation, parallax stage, reel strip
app.js      — scene data, rendering, navigation, parallax, upload, notes, share
```

- **Scenes** are a JavaScript array. Each scene has an `id`, `title`, `year` label, and either an
  inline SVG (`svg`) for the three built-in samples or a data URL (`photo`) for uploads.
- **Rendering** is direct DOM updates: the back layer and the mid layer both show the current
  scene's art; the caption, note box, and reel strip are re-rendered on every scene change.
- **Parallax** is a `mousemove` handler on the stage. It translates the blurred background layer
  a few pixels one way and the main layer a few pixels the other way, with a CSS transition for
  smoothing. On `mouseleave` both layers return to rest.
- **Uploads** use `FileReader.readAsDataURL` and the file input / drag-and-drop events. The image
  is stored only in memory (and the page), never uploaded anywhere.
- **Notes** are a plain object keyed by scene id, persisted to `localStorage` under
  `queenbox-notes-v1` with a short debounce. Sample scenes ship with a default note.
- **Sharing** is a URL hash, `#scene-N`, applied with `history.replaceState` on navigation and
  read on load. The share button copies the current URL.

## Components

| Component | Responsibility |
| --- | --- |
| Box / lid | CSS 3D lid (`rotateX`) that opens and closes; hides the viewer body when closed |
| Stage | Aspect-ratio viewer; three stacked layers (blurred back, main art, vignette + dust front) |
| Reel strip | Horizontal strip of reel cards; click to select; active reel highlighted |
| Note card | Textarea bound to the current scene's note; saved indicator |
| Upload row | File input button + drag-and-drop target (the stage) |

## Visual design

- Palette: dark brown background, cream paper text, deep red box, gold accents — a haunted, vintage feel.
- Typography: Georgia serif throughout; letterspaced small caps for labels.
- Motion: the lid rotates open over 0.8s; dust motes drift in the viewer; layers ease on mouse move.
- Sample scenes are hand-drawn inline SVG in a sepia palette, so the app has zero external assets.

## Correctness

- No claim of AI depth estimation anywhere in code, docs, or UI copy.
- No backend endpoint is referenced; the page makes no fetch calls.
- Uploaded photos are local-only; the README and the share message say so explicitly.

## Testing

- Open `index.html` directly and via `python3 -m http.server`; confirm all three sample reels render.
- Click Prev/Next, the reel strip, and Arrow keys; confirm wrapping and the URL hash updates.
- Open and close the box; confirm the viewer hides and returns.
- Drag a photo onto the viewer; confirm a new reel appears and the note saves after reload.
- Check `node --check app.js` passes and the page has no console errors.
