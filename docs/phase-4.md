# Phase 4 — My Journey

Added a compact homepage preview directly after Selected Work. The My Journey navigation item now links to its existing-style native anchor, `#journey`. The preview is approximately 305px tall on desktop and includes a small custom drawing, exact supporting copy, and Read my story action.

The action opens a full-viewport native dialog with a separately scrollable illustrated article. All three chapters (2, 2 and 5 paragraphs) and the exact two-line ending render immediately; no cards, accordions or hidden chapter text. Content is configurable in the appended `journey` export in `src/data/site.js`.

Custom native SVG scenes use irregular paths and rounded strokes: three lifts with changing floor indicators; a laptop, points, connected nodes and drawn graph; a meeting table, team, planning board, moving backlog task, pink me arrow and a small A paper. A winding SVG path connects the chapters. Desktop text and illustration placement alternates; mobile stacks them. Preview artwork remains present on mobile.

IntersectionObserver triggers scene animations in the reader's scroll container. Paragraphs never animate away or hide. Reduced motion disables indicator, graph and task animation, leaving the graph visible.

Opening focuses Close story and locks homepage scrolling. Native dialog modality keeps focus inside the reader. Escape and the close button close it, restore the exact saved homepage scroll position and return focus to the opener. The scroll region is keyboard focusable; PageDown works. Cleanup restores body overflow and disconnects the scene observer.

## Files

Added `src/components/Journey.jsx`, `Journey.css`, `JourneyIllustrations.jsx`. Updated `src/App.jsx`, `src/components/Navbar.jsx` and `src/data/site.js`. Added these notes and review screenshots. No dependencies, stock imagery, generated images or deployment changes.

## Validation

- npm run lint and npm run build passed.
- Headless Edge: opened the reader, verified all three chapters and nine paragraphs are rendered; graph finishes drawing, task finishes moving, and each scene triggers when scrolled into view.
- Close button and Escape restore the exact saved homepage position and opener focus on desktop, tablet and mobile.
- Four consecutive Tab presses remained within the native dialog; PageDown scrolled the reading region.
- 1440, 768, 390 and 320px rendering checked without horizontal overflow. Screenshots visually inspected. Reduced-motion checks show animation none and a visible graph.
- File hashes confirm Hero.jsx, CareerFocus.jsx, CareerFocus.css, Projects.jsx, Projects.css and index.css are unchanged from the start of Phase 4. Existing subsequent sections and contact functionality remain untouched.
- Review images are in `docs/reviews/phase-4/`.

Physical mobile-device and screen-reader testing were not performed. Handwritten font rendering uses local cursive fallbacks and can vary by platform. No push or deployment.
