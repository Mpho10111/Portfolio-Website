# V2 final validation

Final checks were run against the production bundle with `npm run preview` on a local-only address. No hosted deployment was performed.

- `npm run lint`: passed.
- `npm run build`: passed with Node 24.14.0 and Vite 8.1.0.
- Automated browser checks: all checks in `docs/reviews/final/checks.json` passed.
- Responsive widths: 1920, 1440, 1024, 768, 390 and 320px; no document/navigation horizontal overflow or broken internal anchors. Home, Projects, Skills and Contact active navigation checked.
- All 25 public files returned matching byte counts, including original assets, new photos and PDF. The CV is an actual PDF, not the HTML fallback; view/download actions are enabled.
- Venn selections and visible descriptions, all personal galleries, all certificates with zoom, project enlargement, three-chapter journey, mobile menu and Back to top checked.
- Reduced motion checked. No uncaught runtime exceptions in the browser run.
- EmailJS three configured browser values are present locally. Browser success and failure requests were intercepted and fulfilled locally: **zero real emails sent**. Required-field and malformed-email validation prevented requests; Escape restored original scroll/focus. Actual delivery/account-side rules are not verified by a mock.
- Toodle and UniSquare opened their public sign-in/landing pages; GitHub opened the owner's profile; WhatsApp opened the existing number's contact page. LinkedIn redirected to its sign-in wall, so the profile content cannot be independently confirmed in this session. No messages were sent to any service.
- Credential-pattern and local EmailJS-value scans found no embedded values in the source/documents being committed. `.env.local`, build output and dependencies remain ignored. `.env.example` contains blank values only. No tracked environment/private-key files found in the existing Git history filename review.
- No GPS IFD metadata found in the JPEG files. The owner-supplied CV was checked for obvious private-field markers (identity/banking/date-of-birth/home-address/referee details); none found. Portfolio contact details, CV and personal event photographs are intentionally supplied public content. This is a targeted review, not a guarantee that every possible secret pattern has been detected.

Desktop and mobile home previews are saved alongside the check results. Mobile coverage uses browser emulation, not physical devices or a screen-reader session.

Post-review mobile correction: centred the portrait frame below the text and compensated for the PNG's asymmetric transparent margin. Reduced the gap above the portrait. Measured visible-person centre at 320, 390, 430 and 768px widths: within 3px of viewport centre; no horizontal overflow. Desktop positioning is unchanged. Lint and build passed again, and the 390px preview was updated.

The original local and remote `main` branch were recorded at `9853a297ed0873954fa91482f9c3a296c62351ce` before commit/push. The existing Vercel project was not accessed or modified. Only `portfolio-redesign` is intended for push; post-push remote hashes must match the recorded original main and the new V2 commit respectively.

Deployment settings and separation instructions: [deployment-v2.md](deployment-v2.md).
