# Phase 8 — Contact & CV

Replaced the original inline Contact form with a compact closing section and native modal form. Earlier phases and existing About content remain unchanged. Minimal footer provides “Designed with intention.” and Back to top, which restores focus to the home wordmark and respects reduced motion.

## Configuration and content

- Contact copy and social URLs live in `src/data/site.js` under `contact`.
- Existing email and LinkedIn URLs reused. GitHub account taken from this repository's origin URL; its public profile opened and identified Mpho Murashiwa. LinkedIn opens an authentication wall; profile contents could not be independently verified. Email uses the existing `mailto:` address; no delivery test attempted.
- Existing `site.cvUrl` is the shared navigation/download PDF path. No PDF exists in the repository, so both actions remain disabled. Once a real PDF is supplied, add it under `public/` and set `site.cvUrl` to its public path. No fake file or broken link introduced.
- EmailJS package, environment variable names and `sendForm(serviceId, templateId, form, publicKey)` integration preserved. Existing local environment configuration is present and was not modified or exposed in logs.
- Required name/email/message fields have explicit labels, browser validation and autocomplete where appropriate. Optional phone and subject fields retain the original template field names and functionality. Requests are guarded against duplicate submission. Sending feedback, success/reset and failure/draft retention are preserved, with an email fallback.
- Modal uses the existing native-dialog approach: initial focus, browser focus containment, Escape/close/backdrop dismissal, body scroll locking and scroll/focus restoration. Draft fields and status survive close/reopen.

## Validation

- Lint and production build passed.
- Edge desktop/tablet/mobile widths 1440, 768, 390 and 320: no horizontal overflow. Form fits available viewport and scrolls internally on short displays.
- Empty and malformed-email validation prevented submission; no network request occurred for either.
- EmailJS success and failure tested with browser request interception: all EmailJS requests fulfilled locally before network dispatch. Success resets form and restores submit; failure retains draft and restores submit. Sending state disables duplicate submission.
- Focus containment, Escape, close button and exact scroll/focus restoration passed. Mobile tapping and keyboard opening checked.
- Back to top returns to scroll position zero and focuses the home wordmark, including under reduced motion.
- CV disabled in navigation and closing section. Social links use safe external-link attributes.
- Screenshots: `docs/reviews/phase-8/contact-1440.png`, `contact-390.png`, `form-1440.png`, `form-390.png`.

No live email was sent. Real delivery and EmailJS dashboard/template validity were not verified by sending. Browser mobile emulation is not a physical-device or screen-reader test. No push or deployment performed.
