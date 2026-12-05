# Updated CV and supporting content

- Replaced the public CV asset and navigation path with the supplied `Mpho_Murashiwa_Updated_CV.pdf`, copied unchanged. The superseded V2 CV asset was removed; no V1 files or branch changed.
- Added IBM Z Datathon 2026 — Campus Ambassador, Certificate of Appreciation, Wits University, 17 October 2026. Verified the exact details visually against the supplied certificate PDF. Retained IBM Z Datathon 2025 first place as a separate team achievement.
- Reused the existing certificate image viewer with a high-resolution Windows PDF rendering, preserving the certificate's content and proportions. Included the unchanged original PDF with an optional link in the viewer. No new dependencies, AI image generation or certificate retouching.
- Updated the Journey reference to Wits MSS Data Science Interest Group and selection to represent Wits in national competitions, as stated in the CV.
- Toolkit cross-check: added Express; aligned Product & Business with Requirements Analysis, Product Backlogs, Project Planning, Agile/Scrum, UML, Documentation, Work Tracking and Team Collaboration. No proficiency claims added.
- Updated Toodle's short description to cover frontend features, automated tests, sprint planning, backlogs and task tracking, matching the updated CV.
- The portfolio URL embedded in the CV redirects to V2. Recovered the actual original deployment URL from the GitHub deployment record for the original `main` commit `9853a297ed0873954fa91482f9c3a296c62351ce`: `https://portfolio-website-2fu14nf8r-chipoza.vercel.app/`. Opened it and confirmed the V1 headings, introduction and original content. Added “View V1” only to the V1 slide in Selected Work. No Vercel configuration was changed.

## Checks

- `npm run lint` and `npm run build`: passed.
- Original CV and certificate PDF copies match the supplied files' hashes.
- All checks in `docs/reviews/content-update/checks.json` passed against the local production preview: responsive widths 1440, 768, 390 and 320px; latest PDF serving; separate 2025 award; ambassador details; keyboard opening, image loading, zoom, original PDF access, Escape/scroll/focus restoration; V1-only link; Toodle contributions; MSS Journey wording; CV-aligned product skills.
- Desktop and mobile recognition/viewer screenshots saved with the results. Browser emulation, not physical-device testing.
- Existing layout rules and animation behaviour retained. Only the certificate's optional original-PDF link adds scoped styling.

Commit and push are restricted to `portfolio-redesign`; no merge into `main` or hosting changes.
