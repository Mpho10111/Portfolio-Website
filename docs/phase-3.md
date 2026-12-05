# Phase 3 — Selected Projects Exhibition

Implemented locally on `portfolio-redesign`; no push or deployment.

## Changes

- Updated `src/components/Projects.jsx`; moved its existing `#projects` section directly after CareerFocus in `src/App.jsx`.
- Added reusable `ProjectGallery.jsx`, native-dialog `ProjectImageViewer.jsx`, scoped `Projects.css`, and `src/hooks/useProjectTrack.js`.
- Added configurable `selectedProjects` data in `src/data/site.js`, with exactly Toodle, UniSquare, and Personal Portfolio in that order. Nullable case-study URLs prepare future content without inventing it.
- Copied the four supplied clean application images into `public/images/projects/`; no generation, recolouring or reconstruction. The supplied images contain no browser tabs/address bar/taskbar, so no crop was needed. V1 references the preserved `/project2.png`. V2 is an authentic 1440×810 browser screenshot of the approved local hero.
- Only one image renders per project. Galleries maintain independent image indices, arrow/dot controls, captions, and a subtle fade. Enlarge opens a native modal with Close and Escape support.
- The exhibition travels at 14px/second and loops by recycling visual flex order after a panel leaves view. Three real panels only; stable DOM order and no duplicated keyboard targets. Track width/gap calculations maintain coverage beyond the viewport. Motion pauses on hover, focus, explicit pause, modal opening, reduced-motion preference, hidden tabs and offscreen placement.
- Manual previous/next controls and horizontal pointer/touch dragging are supported. Vertical touch scrolling is preserved. Dragging suppresses accidental image opening. Resizing preserves relative track position; changing an individual gallery does not move it.

## Public links

Browser checks opened the supplied Toodle URL at its public sign-in page and UniSquare URL at its public marketplace landing page. No login, account creation, form submission or restricted academic repository access occurred. Only those two public URLs are linked. No repository link or academic documentation added.

## Preservation

Hero.jsx, CareerFocus.jsx, CareerFocus.css and index.css hashes match the start of Phase 3. Subsequent section components, original assets, dependencies, EmailJS variables/fields, and deployment configuration were not changed. Browser checks still find five About paragraphs, fourteen skills, three certificates, and all five original contact field names. No duplicate projects anchor and no broken internal anchors.

## Validation

- `npm run lint`: passed.
- `npm run build`: passed. An initial automatic permission review timed out before build execution; retry succeeded.
- Headless Edge: movement, hover pause, focus pause, explicit pause, previous/next travel, repeated wrap-around, and gallery independence verified. A boundary was sampled frame-by-frame while the visible incoming panel continued to its next position. A full natural-speed three-project cycle was not timed end to end; repeated manual travel exercised the same wrap normalization.
- All three galleries switched independently with one image per panel. Portfolio V2 uses the captured hero asset. Switching a gallery while the track was partly translated preserved the exact track transform.
- Modal enlargement opened the selected screenshot, focused Close, and closed with Escape.
- Keyboard Tab visited all gallery controls exactly once, brought focused panels into view, and exited into the contact form normally. Exactly three panels remain in the DOM.
- Emulated mobile touch swiped the track 150px without accidentally opening the viewer. Reduced motion stopped autoplay and disabled its control while preserving manual navigation.
- 1920, 1440, 1024, 768, 390 and 320px checks: no document horizontal overflow; all images loaded. Final screenshots inspected at desktop and mobile sizes.

Screenshots: `docs/reviews/phase-3/exhibition-1440.png`, `exhibition-768.png`, `exhibition-390.png`, `exhibition-320.png`.

## Limits

Original screenshots retain their full resolution and colours, adding approximately 6.6MB of project imagery; the second images load when selected. No new image tooling or dependencies were installed. Physical-device and screen-reader testing were not performed. Case studies remain future work as requested.
