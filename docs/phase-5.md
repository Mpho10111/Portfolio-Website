# Phase 5 — Beyond the Screen

Added the compact `#beyond-the-screen` section immediately after My Journey. Four pressable tiles remain in a 2 × 2 grid on desktop and mobile: Leadership, Netball, Athletics and Parkrun. The section uses the exact supplied heading, supporting line and category captions. On phones, tile captions are visually limited to three lines to preserve the compact layout; the full text remains in each gallery and in the accessible tile description.

All seven supplied JPEGs were copied unchanged into `public/images/beyond/` with descriptive filenames. Cover crops use configurable CSS object positions. Gallery images use contain sizing to show the complete original photograph. No generated/stock imagery, pixel retouching, certificates or new dependencies.

A native dialog displays one image at a time, its short descriptive caption, the supplied category caption and an image counter. Previous/next buttons and left/right arrow keys wrap through two-photo galleries. Parkrun has one image and no redundant navigation arrows. Galleries reset to their cover on opening. Native modality contains focus; opening focuses Close, and Escape, Close or the backdrop dismisses the overlay. Cleanup restores body scrolling, homepage scroll position and opener focus. Image fades respect reduced motion.

## Files

- Added `src/components/BeyondScreen.jsx` and `BeyondScreen.css`.
- Appended configurable `beyondScreen` data in `src/data/site.js`.
- Inserted the component in `src/App.jsx`.
- Added seven photographs under `public/images/beyond/`.
- Added these notes and screenshots under `docs/reviews/phase-5/`.

## Validation

- `npm run lint` and `npm run build`: passed.
- Headless Edge: all four galleries opened with Enter; Space also verified. Close starts focused; repeated Tab stayed within the dialog.
- Previous button and ArrowRight selected the expected grouped photographs. Mobile touch opened Athletics and tapped Next in Netball. Every open gallery rendered one image. Parkrun showed 1 / 1.
- Escape and Close worked; all four categories restored exact homepage scroll position and opener focus.
- Gallery rendered without internal scrolling at the tested mobile size. Reduced-motion image animation was none.
- 1440×810, 1024×576, 768×1024, 390×844 and 320×844 checks: 2 × 2 grid, loaded covers, no horizontal overflow, and the complete new homepage section fits beneath the sticky navigation. Section screenshots and gallery screenshots were visually inspected.
- Hash comparison confirms the existing hero, diagram, projects, journey, navigation and global styles are unchanged from the start of Phase 5. Subsequent sections, EmailJS and deployment configuration remain untouched.

Physical-device and screen-reader testing were not performed. Original images retain their supplied file sizes. No push or deployment.
