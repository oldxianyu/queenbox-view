# Steering — project structure

## Layout

```
queenbox-view/
├── index.html          # page structure only; no inline CSS or JS
├── style.css           # all styling
├── app.js              # all behaviour, plain JS, no framework
├── README.md           # what it does, how to run it
├── LICENSE             # MIT
└── .kiro/
    ├── specs/queenbox-view/   # requirements.md, design.md, tasks.md
    ├── steering/structure.md  # this file
    └── hooks/queenbox-view.json
```

## Conventions

- **Static only.** No build step, no backend, no API keys, no network calls. If a feature needs a server, it does not belong in this project.
- **Honest copy.** Never claim AI depth estimation, a backend, or any feature that is not in the code. The depth effect is parallax; say so.
- **No external assets.** Sample scenes are inline SVG; fonts are system serif. The app must work offline from a double-click.
- **Separation.** HTML is structure, CSS is presentation, JS is behaviour. Keep it that way.
- **`.kiro/` is source, not scratch.** Never add `.kiro` to `.gitignore`. Judges must be able to see the specs, steering, and hooks in the repo.
- **Notes are local.** Per-scene notes live in `localStorage` under `queenbox-notes-v1`. Uploaded photos never leave the device.
- **Keep it small.** Prefer a small, working feature over a large, half-working one.
