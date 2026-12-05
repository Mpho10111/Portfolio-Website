# Phase 1 development notes

Local-only implementation on `portfolio-redesign`. No push or deployment.

## Editable configuration

`src/data/site.js` owns the academic introduction, portrait path, and optional CV URL. Set `cvUrl` to a real destination to enable View CV. My Journey and Final Year remain visibly unavailable until their sections exist.

## Portrait assets

- Original: `public/images/hero-portrait-original.jpeg`, copied without modification from the supplied JPEG.
- Cutout: `public/images/hero-portrait.png`, prepared using the imagegen background-extraction workflow. This is an AI-assisted derivative, not pixel-identical manual extraction. The original remains the source of truth.
- The hero uses this separate transparent asset twice with CSS masks, a plum glow, and an arc. The complete mockup is never used as a website background.
- Replace the portrait path when the professional headshot is available, planned by the end of January 2027. This note is intentionally absent from the public page.
- Existing `public/main_picture.jpeg` and every other original asset remain intact.

## Scope and preservation

About, skills, projects, certificates, and contact JSX remain unchanged. Their CSS receives dark theme compatibility. EmailJS field names, variable names, and submission behaviour are untouched. Email, LinkedIn, and WhatsApp links remain in the hero with accessible names. No real message was submitted.

Fonts use Google Fonts (Inter and IBM Plex Mono) with system fallbacks. Offline/network-blocked sessions use the fallbacks. No packages were added.

## Local preview

From `portfolio`: `npm run dev`, then open the local URL printed by Vite.

## Validation

`npm run lint` passed. `npm run build` passed after allowing Vite's Windows helper outside the sandbox. Browser validation uses local headless Edge with a separate temporary profile; screenshots and the temporary CDP inspection script are outside the repository. Final viewport results are recorded in the implementation handoff.

Final browser checks: 1920, 1440, 1024, 768, 390, and 320px widths had no horizontal overflow, missing portrait, or broken internal anchors. Desktop headline occupied three lines. Screenshots were visually compared with the supplied PNG and refined for headline scale, larger foreground portrait, background duplicate and tablet spacing. Inter loaded in the browser. Mobile menu opening, Escape with focus return, a physical click navigating to Projects and closing the menu, active navigation, and reduced-motion disabling were verified. Existing rendered content counts: five About paragraphs, fourteen skills, two projects and three certificates; all five contact field names remain present. CV is disabled. No email delivery was tested.

The visual treatment is a close implementation rather than a pixel-identical reproduction: original photo framing differs from the generated reference, and the cutout is an AI-assisted derivative. Future navigation entries are intentionally unavailable. Contact form accessibility beyond the shared focus treatment remains for a later phase because its component and behaviour are preserved.
