# Requirements — Queenbox_view

## Introduction

Queenbox_view resurrects the View-Master stereoscopic viewer as a web keepsake-box viewer.
A user opens a vintage box, picks a reel, and views old photos as scenes with a simple depth effect,
a short note per scene, and a shareable link. It is a static web app: no backend, no build step, no API keys.

## Glossary

- **Box**: the vintage keepsake box on the page; its lid opens and closes.
- **Reel**: one scene in the box (a photo or a built-in sample scene).
- **Scene**: the image shown in the viewer, with a title, a reel label, and a note.
- **Depth effect**: parallax — scene layers move at different speeds on mouse move. It is a visual trick, not AI depth estimation.

## Requirements

### Requirement 1: The app runs as a static page

**User Story:** As a visitor, I want to open the app without installing anything, so that I can try it immediately.

#### Acceptance Criteria

1. WHEN the `index.html` file is opened in a browser, THEN the page loads with no network requests to any backend.
2. WHEN the folder is served by any static file server, THEN the app works the same way.
3. WHEN JavaScript is the only runtime dependency, THEN no build step is required.

### Requirement 2: The box opens and closes

**User Story:** As a visitor, I want to open and close the keepsake box, so that the viewer feels like a real object.

#### Acceptance Criteria

1. WHEN the page loads, THEN the box is open and the viewer is visible.
2. WHEN the user clicks "Close the box" or the lid, THEN the lid closes and the viewer hides.
3. WHEN the user clicks "Open the box", THEN the lid opens and the viewer returns.

### Requirement 3: Sample reels work with no upload

**User Story:** As a visitor, I want to see something immediately, so that I do not have to upload a photo first.

#### Acceptance Criteria

1. WHEN the page loads, THEN three sample reels are shown: "The Old Garden", "Grandmother's Kitchen", "Winter Station".
2. WHEN a sample reel is selected, THEN its scene, title, and reel label are shown in the viewer.

### Requirement 4: Photo upload

**User Story:** As a user, I want to add my own photos, so that the box holds my own memories.

#### Acceptance Criteria

1. WHEN the user picks an image file, THEN it is added as a new reel and shown immediately.
2. WHEN the user drags an image file onto the viewer, THEN it is added as a new reel.
3. WHEN a non-image file is dropped, THEN the app shows a message and adds nothing.
4. WHEN a photo is uploaded, THEN it is read locally with FileReader and never sent anywhere.

### Requirement 5: Reel navigation

**User Story:** As a user, I want to flip through reels, so that I can browse the box like a View-Master.

#### Acceptance Criteria

1. WHEN the user clicks "Next reel" or "Prev reel", THEN the next or previous scene is shown, wrapping at the ends.
2. WHEN the user clicks a reel in the strip, THEN that scene is shown.
3. WHEN the user presses ArrowRight or ArrowLeft (outside the note box), THEN the next or previous scene is shown.

### Requirement 6: Depth effect

**User Story:** As a visitor, I want the scene to feel a little 3D, so that it recalls looking through a viewer.

#### Acceptance Criteria

1. WHEN the mouse moves over the viewer, THEN the background layer and the main layer shift in opposite directions at different speeds.
2. WHEN the mouse leaves the viewer, THEN the layers return to their resting position.
3. WHEN the effect is described anywhere, THEN it is described as parallax, never as AI depth estimation.

### Requirement 7: Notes per scene

**User Story:** As a user, I want to write a note for each scene, so that the memory is kept with the photo.

#### Acceptance Criteria

1. WHEN the user types in the note box, THEN the note is saved for the current scene.
2. WHEN the page is reloaded, THEN each scene's note is restored from localStorage.
3. WHEN a sample scene is first shown, THEN it shows its built-in default note.

### Requirement 8: Share by link

**User Story:** As a user, I want to share a scene, so that family can open the same reel.

#### Acceptance Criteria

1. WHEN the user clicks "Copy link to this scene", THEN a URL with `#scene-N` for the current scene is copied.
2. WHEN the app loads with `#scene-N` in the URL, THEN scene N is shown first.
3. WHEN the link is shared, THEN the app states that uploaded photos are local-only and are not shared by the link.
