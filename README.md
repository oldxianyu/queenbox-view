# Queenbox_view

A web 3D keepsake-box viewer that resurrects the old **View-Master** stereoscopic viewer.

> The View-Master is dead. Long live the View-Master. Slide a reel in, open the box, and look again.

Built for **Kiroween 2026** (Devpost), **Resurrection** category: bring your favourite dead technology back to life.

## What it does

- **A box that opens.** A vintage keepsake box with a lid that lifts to reveal the viewer.
- **Three sample reels built in**, so it works with no upload at all: *The Old Garden* (1962), *Grandmother's Kitchen* (1974), *Winter Station* (1958).
- **Upload your own photos** — file picker or drag & drop onto the viewer. Photos never leave your device; there is no backend.
- **A simple depth effect.** Moving your mouse over the viewer shifts the scene layers at different speeds (parallax). No AI depth estimation is claimed or used.
- **A note per scene.** Write a short note for each reel; notes are saved in your browser's `localStorage`.
- **Flip through reels** with buttons, the reel strip, or ← / → keys.
- **Share by link.** The share button copies a link with `#scene-N` that opens the same scene on another device. (Uploaded photos are local-only and are not shared by the link.)

## How to run it

No build step, no server, no API keys.

```bash
# Option 1: just open it
open index.html        # or double-click index.html

# Option 2: serve it
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure: box, viewer, reels, notes |
| `style.css` | Vintage haunted styling, box lid, parallax stage |
| `app.js` | Reels, parallax, upload, notes, share links (plain JS, no framework) |
| `.kiro/specs/queenbox-view/` | Kiro spec: requirements, design, tasks |
| `.kiro/steering/structure.md` | Project conventions |
| `.kiro/hooks/` | Kiro hook config |

## Built with

Kiro — specs, steering docs and hooks live in `.kiro/` at the repo root (deliberately **not** gitignored, so judges can see the Kiro usage).

## License

MIT — see [LICENSE](LICENSE).
