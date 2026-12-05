# Phase 2.1 — clearer diagram interactions

Changed only CareerFocus.jsx and CareerFocus.css, plus these review notes/screenshots. Circle geometry, labels, colours, handwritten annotation, and subsequent sections are preserved.

- Hover/focus: 20% fill, brighter matching outline, restrained 8px diffused colour shadow.
- Selected: 24% fill and persistent matching lighting; previous selection transitions back to default in 240ms.
- Explanation heading inherits the circle colour; central selection uses soft white. Content fades in over 220ms, within the existing stable-height explanation area.
- Added the small pointer icon and instruction. Central figure and annotation have hover/focus feedback and remain reset controls.
- On activation, nearest scrolling brings the explanation into view if needed; keyboard focus stays on the control. Reduced motion uses instant scrolling and no fade.

Validation: npm run lint and npm run build passed. Headless Edge confirmed colour, fill and glow, persistence after pointer exit, default restoration, all four keyboard selections, and mobile touch selection including both reset controls. All descriptions reached full opacity and were visible within the viewport on desktop and mobile. Explanation height stayed 130px on desktop and 155px on mobile across all tested selections. No horizontal mobile overflow. Reduced-motion animation was none. Screenshots for all four states were visually inspected and saved in docs/reviews/phase-2.1. Physical device/screen-reader testing was not performed.

No push or deployment.
