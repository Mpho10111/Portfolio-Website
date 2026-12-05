# Phase 1.1 — visual refinement

Implemented on the existing `portfolio-redesign` branch. No push or deployment.

## Changes

- Centred 1200px navigation and hero container. Desktop navigation reduced from 88px to 64px.
- Headline reduced from about 66px/700 to 49px/600 at 1440px; improved line height and restrained tracking. Full approved text preserved.
- Compact 44px buttons with quiet hover states; smaller wordmark, interest icons and metadata.
- Interests and scroll cue share a divider row, following the user's latest proportion reference. All three contact destinations remain available below it.
- Removed duplicate portrait and arc completely. Reduced ambient lighting to a small, low-opacity plum gradient.
- Switched to the untouched original JPEG after comparing the AI-assisted cutout and observing reconstructed facial/neck/clothing details. The original is cropped and edge-faded with CSS; its wall remains partly visible. No additional image generation, pixel retouching or background removal was performed. The prior cutout and every original asset are preserved.
- Portrait presentation is substantially smaller; the desktop frame is capped at 340px, compared with the previous 45%-wide cutout (about 641px at 1440px). These bounds are not directly equivalent because the original includes its surroundings. Final sizing follows the user's later compact proportion reference.
- Consolidated the accumulated hero CSS overrides. Existing section styling is preserved verbatim, including its mobile padding rule.
- Entrance animations shortened with a 6px movement and reduced staggering. Reduced-motion handling, landmarks, skip link, focus styles and mobile menu preserved.

## Validation

- `npm run lint`: passed.
- `npm run build`: passed (Vite Windows helper run outside the sandbox).
- Headless Edge screenshots inspected at desktop, tablet and mobile sizes; no horizontal overflow or broken anchors at 1920, 1440, 1024, 768, 390 or 320px.
- Complete welcome section, including interests and scroll cue, fits 1920×1080, 1440×810 and 1024×576. Portrait and copy do not overlap.
- Mobile menu opens, closes with Escape and returns focus. A physical browser click on Projects reaches its anchor, closes the menu and updates active navigation.
- Reduced-motion check: animation none, scrolling auto. Inter 600 successfully loaded in the final browser check.
- Preserved five About paragraphs, fourteen skills, two projects, three certificates and all five EmailJS field names. Section source files, dependencies and deployment configuration remain unchanged. No form submission sent.

## Screenshots

- [Desktop before](reviews/phase-1.1/desktop-before.png) — 1440×810.
- [Desktop after](reviews/phase-1.1/desktop-after.png) — 1440×810.
- [Tablet after](reviews/phase-1.1/tablet-after.png) — 768×1024.
- [Mobile after](reviews/phase-1.1/mobile-after.png) — 390×844; the remaining hero continues below this viewport.

## Remaining limits

Original photograph framing includes the wall and right-edge crop. Fading does not remove the background. This deliberately prioritises authentic appearance. Fonts still depend on Google Fonts with system fallbacks. CV and future navigation remain intentionally disabled. Screenshots are viewport captures rather than full-page captures.

## Portrait-only follow-up

At the user's request, the homepage now reuses the initial approved transparent `hero-portrait.png` without further image generation or retouching. The compact frame dimensions are unchanged. The image uses contain sizing instead of the original-photo crop, a longer lower fade, minimal side fading, and a 24px inward desktop position adjustment. The existing extremely subtle plum lighting is unchanged. No duplicate portrait or arc was restored; typography, text, navigation, buttons, and all other content remain unchanged.

Lint and build passed. Headless Edge checks at 1920, 1440, 1024, 768, 390 and 320px confirmed the portrait loads, no horizontal overflow and no broken internal anchors. Desktop and mobile screenshots were visually inspected. This restores the previously generated asset; it does not claim pixel-identical facial fidelity to the original photograph.
