# Tasks — Queenbox_view

- [x] 1. Scaffold the static app
  - [x] 1.1 Create `index.html` with box, viewer stage, reel strip, note card, and about section
  - [x] 1.2 Create `style.css` with the vintage palette, lid animation, and parallax stage
  - [x] 1.3 Create `app.js` with scene data, rendering, and navigation
  - _Requirements: 1, 2, 3, 5_

- [x] 2. Build the three sample reels
  - [x] 2.1 Draw "The Old Garden" (1962) as inline SVG
  - [x] 2.2 Draw "Grandmother's Kitchen" (1974) as inline SVG
  - [x] 2.3 Draw "Winter Station" (1958) as inline SVG
  - _Requirements: 3_

- [x] 3. Add the depth effect
  - [x] 3.1 Stack blurred background, main art, and vignette/dust foreground layers
  - [x] 3.2 Add mousemove parallax with opposite-direction layer movement
  - [x] 3.3 Reset layers on mouseleave
  - _Requirements: 6_

- [x] 4. Add photo upload
  - [x] 4.1 File input that adds an uploaded image as a new reel
  - [x] 4.2 Drag-and-drop onto the viewer, with a message for non-image files
  - _Requirements: 4_

- [x] 5. Add notes and sharing
  - [x] 5.1 Per-scene note textarea saved to localStorage (`queenbox-notes-v1`)
  - [x] 5.2 Default notes for the three sample scenes
  - [x] 5.3 Share button copying a `#scene-N` link; deep-link on load
  - _Requirements: 7, 8_

- [x] 6. Document and verify
  - [x] 6.1 Write README.md, MIT LICENSE, and the Kiro spec (requirements, design, tasks)
  - [x] 6.2 Write `.kiro/steering/structure.md` and `.kiro/hooks/queenbox-view.json`
  - [x] 6.3 Test: `node --check app.js`, serve with `python3 -m http.server`, open the page and click through all three reels
  - [ ] 6.4 Push to `oldxianyu/queenbox-view` (public) and verify the files on GitHub — blocked: GitHub MCP `create_repository` returns 403 "Resource not accessible by integration"; see final report
  - _Requirements: 1_
