# Phase 6 — Recognition & Learning

Added immediately after Beyond the Screen. The previous Datathons presentation is no longer rendered: its three original assets are reused here, with the `datathons` anchor preserved. Earlier phases, About, Skills and Contact remain unchanged. No dependencies added.

## Verified certificate wording

- `datathon1.png`: IBM Z Datathon 2025; First Position **at TUT, South Africa**. No claim of worldwide first place is made. Team context supplied by the user.
- `datathon2.png`: Annual DIRISA Student Datathon Challenge; third place **research**; University of the Witwatersrand; 30 November–3 December 2025. Team context supplied by the user.
- `greendigitalcert.png`: Green Digital Infrastructure **Training**, certificate of **attendance**, 16–17 April 2026. This replaces the requested shorthand conference/participation wording with what the certificate actually states.

## Implementation

`src/data/site.js` exports grouped recognition entries. Additional completed certifications can use another nonempty group with the same fields. Empty groups are omitted; no placeholders appear.

`Recognition.jsx` and its scoped CSS provide two prominent award entries and one quieter attendance entry. Native buttons open a native modal dialog using the established gallery interaction pattern. The viewer shows the unchanged certificate in full using contain sizing, with 100–300% zoom, fit reset, keyboard-scrollable panning, focus containment, Escape/close/backdrop dismissal, body scroll locking and exact scroll/focus restoration. No animations in the viewer; hover transitions respect reduced motion.

## Validation

- `npm run lint` and `npm run build`: passed.
- Edge browser: desktop 1440×810, tablet 768×1024, mobile widths 390 and 320: no horizontal overflow, all three entries displayed.
- All three original documents loaded; full fit rendering checked visually.
- Enter activation, focus trap, Escape, close button, restored scroll and focus: passed.
- Zoom, fit reset and overflow panning checked; mobile touch open/zoom/close passed.
- Reduced-motion hover transition: 0 seconds.
- Screenshots saved under `docs/reviews/phase-6/`.

Limitations: mobile checks use browser emulation, not a physical device or screen reader. Zoom preserves source images; it cannot recover detail absent from the originals, particularly the photographed DIRISA certificate.

Nothing pushed or deployed.
