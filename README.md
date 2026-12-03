# Eric Lu — portfolio foundation

React + TypeScript + Vite, with Tailwind CSS v4 and self-hosted Geist. Development stays in this repository root. Planning documents and `.agents/skills` are preserved.

## Local development

Use Node 22.12+ (Node 26.10 was used for validation).

```sh
cd ~/Desktop/ericlu-portfolio
npm ci
npm run dev
```

Open the Local URL printed by Vite, normally http://localhost:5173. Dependencies are already installed after the foundation setup, so `npm run dev` is enough. Stop the server with Ctrl+C. npm uses the ignored `.cache/npm` directory to avoid reliance on the user-wide npm cache.

## Checks and production preview

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

Production preview normally serves http://localhost:4173. This is a local preview, not deployment. Vite may choose another port if one is occupied.

## Structure

- `src/app`: app entry and theme provider/resolver.
- `src/components/layout`: app shell, container, section, responsive header.
- `src/components/ui`: theme controls and text link.
- `src/content`: supplied personal details and unverified project candidates.
- `src/styles`: semantic light/dark tokens, typography, responsive compositions.
- `src/test`: behavior tests and pre-paint theme integration tests.

Add full sections individually as they are approved. Keep navigation destinations in `src/content/portfolio.ts` and only expose sections once they exist. The homepage now implements the approved Inside the Interface hero and a working signal study. Other portfolio sections remain pending. DrawingByDrew is a candidate only and has no invented description or contributions.

## Theme architecture

A compact Theme disclosure contains accessible Light / Dark / System choices, with Escape and focus restoration. Dark is the default for first-time visits; existing saved choices are preserved. The inline head script resolves the theme before paint. React synchronizes the document theme, browser color scheme, and theme-color metadata. The provider listens for OS preference changes and cross-tab storage updates, and continues to work when storage is blocked. Shared tests keep the inline resolver and React resolver aligned.

Semantic CSS variables map to Tailwind theme utilities. Base values live in `src/styles/tokens.css`; dark variants use `data-theme`, never an unrelated class or independent OS rule. Reduced motion disables decorative movement. Future Motion components must also honor reduced motion; Motion/GSAP/WebGL are intentionally not baseline dependencies yet.

## Accessibility and release boundaries

Skip link, landmarks, real anchors, visible focus, a disclosure-style mobile navigation, Escape-to-close with focus restoration, and 44px controls are included. The disclosure uses normal document tab order, not a modal focus trap. No placeholder section links or fake contact form.

The unfinished foundation has `noindex, nofollow`. Remove it as an explicit launch task once real content is complete. No graduation date, experience, or project contributions are claimed. Font licensing is retained in `licenses/geist-OFL.txt`; the font package is bundled locally, with no external font request.

See PRODUCT.md, DESIGN.md, IMPLEMENTATION-PLAN.md, and DESIGN-SKILLS.md for context. Foundation commit: a66d9b6 (feat: establish portfolio foundation). Phase 2 remains uncommitted for review. No push has been authorized.

## Homepage experiment

`src/sections/home/signal.ts` computes 128 sine samples from the frequency and amplitude. The same data drives the SVG plot, peak and RMS readings. Interface / Structure preserves the inputs and reveals the actual equation. Reset restores defaults. This is a portfolio interaction, not a claim about DrawingByDrew or professional experience.


## Projects milestone

React Router now owns `/`, `/projects`, `/projects/:slug`, `/about`, and `/contact`. About and Contact are reserved placeholder pages; the existing homepage is preserved. Project records live in `src/content/projects.ts`; unknown details, images, and links stay explicitly pending. The C RPG is a concept only.

Gallery previews and detail heroes share native View Transition names (420ms), with reduced-motion opt-out and ordinary navigation fallback. No animation dependency was added. Keyboard focus moves to the route heading; scroll restoration and real links preserve navigation behavior. Production hosting must rewrite non-asset routes to `index.html` for direct links.

Validation: 25 tests pass; production build/type check pass. Desktop dark and mobile light gallery/detail reviewed. The available preview browser does not support View Transitions, so the expanding animation needs visual review in a supporting browser. Reduced-motion rules are implemented, not browser-emulated. JS is about 104KB gzip.

Preview: run `npm run dev -- --host 127.0.0.1` and open the printed URL with `/projects`. No milestone changes have been committed or pushed.


## The Drew Gallery verification (2026-10-29)

The supplied repository `https://github.com/drewdrawsofficial/The-Drew-Gallery` is public. Its `main/index.html` matched the deployed `https://drewdrawsofficial.github.io/The-Drew-Gallery/index.html` byte-for-byte (SHA256 `bf8a178139fd9a2ea9ec84c12c993201a7bd1a673420c7263e44c3b10f88b566`). This establishes the homepage correspondence, not a full deployment audit.

Source evidence: `index.html` and `drawing-portfolio.html` implement inline lightboxes; the latter uses native lazy loading. `styles.css` contains semantic theme variables and responsive gallery rules. `theme-toggle.js` persists theme choice. `contact.html` fetches JSON with HTML fallback. `admin/config.yml` declares Git Gateway but no operational CMS is claimed. No frontend framework/build manifest was found in the inspected tree.

Real screenshots were captured from the live homepage (1440×1000), category index (1440×1000 and 390×844), and drawing lightbox (1440×1000). JPEG copies in `public/projects/drew/` total approximately 616KB; originals are in the chat outputs. Gallery images are lazy-loaded and full captures can be opened from keyboard-accessible links. Screenshots preserve the source website’s colors in both portfolio themes.

Personal role, implementation ownership, dates, collaborators, challenges, and outcomes require Eric’s confirmation. Existing work is preserved; nothing committed or pushed.
