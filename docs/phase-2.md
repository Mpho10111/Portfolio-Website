# Phase 2 — Three things that define me

Added `CareerFocus.jsx` and its scoped `CareerFocus.css` immediately after Hero. Configurable diagram content lives in `src/data/site.js`. App imports the new section; Hero's scroll cue now targets `#career-focus`. No other hero changes or subsequent section redesign were made in this phase.

Three equal SVG circles use the requested lavender, dusty pink and sage colours, 9% default fill, 16% hover fill, 24% selected fill and 240ms transitions. The central outlined stick figure is the default selection; the handwritten annotation and curly arrow use the pink accent. Four selections update a single polite live explanation. The annotation is also a keyboard-accessible reset control. Enter, Space, visible focus and reduced-motion support are included. No dependencies added.

Validation: lint and production build passed. Headless Edge verified clicks and Enter on all four selections, Space on the annotation reset, and the updated scroll target. Screenshots inspected at 1440, 768, 390 and 320px; no horizontal overflow or clipped annotation. Screenshots are saved under `docs/reviews/phase-2/`.

Limitation: the brief referred to an approved diagram reference, but only the text attachment was available. This implementation follows the written specification; comparison with that missing image remains pending. The handwritten annotation uses Segoe Print with cursive fallbacks and can vary slightly by platform. Physical mobile-device and screen-reader testing were not performed.

No push or deployment.
