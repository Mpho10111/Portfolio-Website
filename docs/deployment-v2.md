# V2 deployment handoff

## Separate V1 and V2

- Repository: `Mpho10111/Portfolio-Website`.
- Original branch: `main`, commit `9853a297ed0873954fa91482f9c3a296c62351ce` at the start of the final review. GitHub identifies `main` as the default branch. No changes or merge are made to it.
- V2 branch: `portfolio-redesign`. All V2 code, supplied assets and review documentation are committed here.
- Existing Vercel project is not modified, linked, overwritten or deleted by this work. Its hosting settings are not accessible locally, so its configured production branch/domain cannot be independently confirmed from this repository.

When creating the **separate** V2 Vercel project, select this repository and set its **production branch to `portfolio-redesign`**. Leave the original project's branch, domains and settings as they are. Do not merge V2 into `main` if V1 should remain unchanged.

## Build settings

| Setting | Value |
| --- | --- |
| Root directory | Repository root (`.`); leave Vercel's Root Directory unset |
| Framework preset | Vite (React) |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js | 24.x, matching local validation |

The local repository folder is named `portfolio`, but GitHub's root already contains `package.json`; do **not** set the remote root directory to `portfolio`.

## Environment

Set these values from the existing local `.env.local`/EmailJS account in the **new V2 project** before building:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

`.env.local` remains ignored and is not pushed. `.env.example` contains names only. Vite includes `VITE_` values in browser bundles; these are EmailJS browser identifiers/public key, not private server credentials. Never put an EmailJS private key or other private secret in a `VITE_` variable. If EmailJS restricts allowed origins, add the new V2 URL in EmailJS without removing the V1 URL. Changes to these build-time variables require a new build.

Contact form keeps the existing EmailJS package, variable names and template fields: `user_name`, `user_email`, `phone`, `subject`, `message`. Final checks use intercepted responses and do not send email. Actual delivery and account-side origin/template settings still require a deliberate real-world check after deployment.

## Content and assets

- `src/data/site.js`: content, projects, personal galleries, recognition, toolkit, social links and CV path.
- Current CV: `public/documents/Mpho_Murashiwa_Updated_CV.pdf`, used by the navigation's View CV action.
- Original V1 images and certificates remain present. V2 artwork is under `public/images/`.
- Current site uses anchor navigation, with no client-side path router or required rewrite rules.
- Google Fonts are external; system font fallbacks remain available.

Published photos, certificates, the CV and public contact details are intentional portfolio content supplied/approved by the owner. The CV is served unchanged. No private environment file is included. Review captures under `docs/reviews/` are repository documentation, not runtime routes.
