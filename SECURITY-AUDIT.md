# Portfolio pre-launch audit

Baseline: dd79e22; fixes are local and not committed or deployed. Scope: ericlu-portfolio source, reachable local Git history, installed/locked dependencies, public assets, Pages workflow, existing live response headers, local development and production-path previews. This is an engineering review, not certification, penetration-test coverage, legal advice, or a guarantee of security or WCAG conformance.

## Findings and disposition

| Priority | Finding | Disposition |
| --- | --- | --- |
| Critical advisory / development exposure | Vite 8.3.5 matched GHSA-p4f5-76q4-ffq7, concerning network-exposed development servers. Pages serves build files and does not run Vite. | Updated to 8.4.5. Continue binding local preview/dev servers to 127.0.0.1; don't publish their ports. |
| High advisory / development dependency | parse5 matched GHSA-wp8c-jm64-5g84. | Lockfile patched; full npm audit now reports zero known advisories. |
| Medium | Continuous canvas motion had no explicit pause control. | Added keyboard-operable pause/resume; uses existing static reduced-motion drawing and cleanup. Scroll reveals keep content fully opaque before entering view. |
| Medium | No production CSP. | Build inserts exact SHA-256 hashes for inline bootstrap scripts. Self-hosted scripts/fonts/images only, no network connections/frames/objects/workers/forms, no inline event handlers. Inline styles remain allowed for Motion and dynamic layout. CSP is defense in depth; same-origin hosted content shares trust. |
| Medium | Actions used movable tags and build steps had deployment privileges. | Verified official tag SHAs and pinned them. Build has read-only repository permission; deploy alone gets Pages/OIDC permissions. Credentials are not persisted; jobs have timeouts; PR builds cannot deploy. |
| Medium | No ongoing dependency update workflow. | Added weekly npm and Actions Dependabot configuration, advisory gate, and security/build-boundary regression checks. |
| Low | No privacy/accessibility/site-use information. | Added accurate informational routes and footer navigation with the existing public email contact. These are not legal guarantees. |
| Residual | GitHub account MFA, collaborator access, branch protection, deployment environment approval. | Branch-protection API returned 403 for the integration. Owner must inspect settings; no account permissions changed. |
| Separate high-priority unknown | Archived Run a Business uses Firebase; its access rules remain unchanged. | Portfolio has no Firebase dependency or client connection. Vercel pause does not lock its database or preview deployments. Owner previously deferred Firebase sign-in. No live data changed. |

## Architecture, security, and privacy inventory

- Static React/TypeScript/Vite SPA on public GitHub Pages; no application server, authentication, database, upload endpoint, payment flow, messaging service, analytics SDK, or contact form. No backend was introduced. Rate limits, authentication/authorization, upload validation, deletion/export dashboards and spam middleware are not applicable to this architecture.
- No unsafe HTML rendering, eval, or runtime user-controlled external URL path found in application source. Content is typed local data rendered by React. External project URLs are regression-checked for HTTPS; new-tab screenshot links already use noreferrer, which also prevents opener access. Same-tab links need no opener relationship changes.
- Fonts and screenshots are self-hosted. External services are reached through visitor-initiated links/email, not embedded trackers. Canvas pointer activity remains local; existing loops stop when hidden/offscreen and clean up on unmount. No cloud recursion/polling was found in portfolio code.
- Theme preference uses ericlu-theme in localStorage; React Router uses sessionStorage scroll positions. Neither is sent to a backend. Browser clear-site-data controls remove them. Site code does not set tracking cookies; no cookie banner was added. Hosting request logs, caches and network identifiers are controlled by GitHub; no claim that the host collects nothing.
- Project paths under erictlu.github.io share an origin. localStorage and DOM trust are not separated by project path; sessionStorage shares within the relevant tab/origin. A compromised sibling site can affect shared-origin storage. Keep credentials and confidential data out; future authenticated apps should use separate origins with proper server controls. CSP self also trusts that origin.
- Pattern-scanned all locally reachable Git revisions for private-key headers and high-confidence AWS/GitHub token formats: no matches. This is not exhaustive entropy, remote-deleted-history, or secret-provider validation. No environment/private-key files were identified in current tracked/public file review. No history rewritten.
- Nine JPEG screenshots contain only EXIF color space and dimensions in the inspected EXIF IFD; no GPS values. No public résumé is configured. Contact email and public academic/project information remain intact. No personal information was removed. Public asset inventory has 13 original images/icons plus newly added third-party notices. Visual screenshots may still need owner confirmation for permissions/confidentiality; metadata inspection does not prove contents are non-sensitive.

## HTTP and hosting limits

The existing live root returned HTTPS 200 and HSTS max-age=31556952. Observed headers did not include CSP, Referrer-Policy, Permissions-Policy, X-Content-Type-Options, X-Frame-Options or frame-ancestors. The checked local build now has a supported HTML CSP and referrer meta policy. GitHub Pages has no repository-controlled arbitrary response-header configuration; adding a _headers file would not enforce those headers. HSTS, Permissions-Policy, nosniff and frame-ancestors/X-Frame-Options require host/CDN header control. CSP frame-ancestors cannot be enforced through a meta tag. Framing remains a residual risk. No paid proxy, new domain, or hosting migration was introduced.

GitHub Pages documents a soft 100 GB/month bandwidth limit, rate limiting and possible inability to serve over-quota sites; this isn't the Netlify overage scenario. The public repo's Actions builds use GitHub infrastructure; timeouts and concurrency reduce unnecessary builds but do not establish an account-level spending cap. Owner billing/payment/integration settings were not accessible or changed. Paused Vercel projects and external Firebase are separate resources. The portfolio cannot impose caps on those accounts.

## Accessibility verification actually performed

- 29 Vitest tests pass, including theme behavior, storage failure, keyboard navigation, route transitions, image/link constraints, pinned Actions, and animation pause with prefers-reduced-motion mocked true. jsdom emits expected canvas getContext warnings; it does not render or evaluate the actual canvas.
- Browser axe-core WCAG A/AA (2.0/2.1/2.2 tags) scanned home, /projects, all three case studies, /privacy, /accessibility, /terms in light and dark: no automatic violations reported at scan time. Evidence: chat outputs/axe-results.json. Some pages return color-contrast as incomplete; this is not a pass on those elements. Final small changes after scans: keep scroll content opaque and add open-source notices link.
- Core token foreground/background calculations: light primary 17.90:1, secondary 6.40:1, accent 6.84:1; dark primary 17.40:1, secondary 7.92:1, accent 7.09:1. These do not certify every rendered overlay, image or control boundary. Inactive decorative borders aren't necessarily 3:1 controls.
- Manual browser keyboard: Enter and Space pause/resume, Enter theme disclosure, Escape closing/focus return, Tab exit, ArrowRight project change/focus. Unit tests also cover menu Escape and navigation closure. Full exhaustive Tab/Shift+Tab, all states, screen-reader and native Safari verification remain pending.
- Canvas is decorative and aria-hidden. Semantic HTML h1, introduction and links remain; feeding fish is decorative feedback, not a required task. Important project screenshots have descriptions; thumbnail duplicates use empty alt. No meaningful audio/video exists requiring captions.
- Responsive viewport tool attempts did not reliably alter innerWidth (remained 1280), so this audit does NOT claim verified 320/tablet/mobile reflow or 200%/400% zoom. These remain required manual release checks. Browser-emulated reduced motion was unavailable; mocked automated test and code review performed instead. Canvas-drawn name contrast/zoom and a visible text fallback if canvas fails merit further testing.

## Legal, claims, and media

- Existing supplied claims preserved. A repository cannot independently establish authorship, graduation date, honors, collaborator consent or project outcomes. Owner should confirm the current content/portfolio.ts and projects.ts facts; no additional accomplishments were invented.
- Drew artwork/photos retain Drew's rights. Confirm permission to reproduce photographs (including identifiable people) and project screenshots. Transit maps may include third-party map/tile attribution; screenshots must retain required attribution. Run a Business captures may include Stony Brook/Wolfie-related branding; confirm educational/portfolio permissions and avoid implying endorsement. The unused legacy generated koi image remains in public assets and is not represented as a photograph of handmade work. No asset deleted.
- Bundled production package notices added, including font license. Existing skill/repository notices preserved. Public code availability is not blanket permission for screenshot/artwork reuse.
- Privacy, accessibility and site-use pages are informational and provide an existing email reporting channel; no unsupported guarantees, fabricated entity details or response deadlines. No cookie system, compulsory legal acceptance or backend retention system added.
- Exact privacy, accessibility, copyright/trademark and educational project obligations depend on audience, jurisdiction, actual processing and licenses. DOJ guidance discusses public accommodations and government sites; whether particular rules apply to this personal portfolio needs qualified review. WCAG 2.2 AA remains an engineering target, not a statement of legal compliance.

## Files changed

package.json/package-lock.json; vite.config.ts; .github/workflows/pages.yml; .github/dependabot.yml; scripts/pages-routes.mjs; scripts/check-build.mjs; src/main.tsx; src/audit-browser.ts (development only); src/app/routes.tsx; src/components/layout/AppShell.tsx; src/sections/home/Home.tsx; src/styles/index.css; src/pages/Policies.tsx; src/test/security.test.ts; src/test/foundation.test.tsx; public/third-party-notices.txt; this report.

## Owner configuration and future expansion

1. Enable MFA/passkeys, inspect collaborators and public repository visibility, enable secret scanning/push protection where available, and protect main with required build checks and appropriate review. Ensure github-pages environment only deploys main. Integration could not verify these settings.
2. Review public media permissions and supplied personal/project claims; remove/redact only after approval.
3. Complete real 320px, tablet, 200/400% zoom, Safari and screen-reader tests. Review every axe incomplete contrast item. Test canvas failure fallback and motion pause placement.
4. Address separate Firebase rules/billing before re-enabling its game; pausing Vercel does not secure Firebase.
5. Future forms, auth, uploads, analytics or APIs require a fresh review: server authorization, input validation, quotas, request caps, retention/deletion, consent and supplier terms. Never expose private service keys. Use separate origins for sensitive apps.
6. Regenerate third-party notices when dependencies change; review weekly Dependabot PRs. npm audit is time-sensitive and can't detect every vulnerability.

## Reusable deployment checklist

- [ ] Confirm public copy/claims, media permissions, screenshot attribution and résumé contents.
- [ ] Check diff and deployment file inventory for secrets/private artifacts; inspect newly introduced services.
- [ ] npm ci; npm audit --audit-level=high; npm test; GITHUB_ACTIONS=true npm run build.
- [ ] node scripts/pages-routes.mjs; node scripts/check-build.mjs; refresh license notices after dependency changes.
- [ ] Start preview with GITHUB_ACTIONS=true and test actual /ericlu-portfolio/ base, direct routes, Back/Forward, links, images, theme and policy navigation.
- [ ] Run axe in local dev with ?audit=1; Alt+A reruns after changing theme/state. Review incomplete findings manually.
- [ ] Test keyboard, touch, reduced motion, pause/resume, screen reader, both themes, 320px/tablet/desktop and 200/400% zoom.
- [ ] Confirm GitHub permissions/environment rules; no unapproved billing/domain/data changes.
- [ ] Obtain publication approval, deploy, then verify live response headers, routes, console and media. Local fixes are not live until deployed.

## Sources

- https://github.com/advisories/GHSA-p4f5-76q4-ffq7
- https://github.com/advisories/GHSA-wp8c-jm64-5g84
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement
- https://docs.github.com/en/code-security/concepts/supply-chain-security/supply-chain-security
- https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- https://www.ada.gov/resources/web-guidance/
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy
