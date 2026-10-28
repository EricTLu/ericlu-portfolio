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

Add full sections individually as they are approved. Keep navigation destinations in `src/content/portfolio.ts` and only expose sections once they exist. The initial page is an identity/type specimen, not the completed Home design. DrawingByDrew is a candidate only and has no invented description or contributions.

## Theme architecture

Light / Dark / System are explicit accessible pressed buttons. System is the default. The inline head script resolves the theme before paint. React synchronizes the document theme, browser color scheme, and theme-color metadata. The provider listens for OS preference changes and cross-tab storage updates, and continues to work when storage is blocked. Shared tests keep the inline resolver and React resolver aligned.

Semantic CSS variables map to Tailwind theme utilities. Base values live in `src/styles/tokens.css`; dark variants use `data-theme`, never an unrelated class or independent OS rule. Reduced motion disables decorative movement. Future Motion components must also honor reduced motion; Motion/GSAP/WebGL are intentionally not baseline dependencies yet.

## Accessibility and release boundaries

Skip link, landmarks, real anchors, visible focus, a disclosure-style mobile navigation, Escape-to-close with focus restoration, and 44px controls are included. The disclosure uses normal document tab order, not a modal focus trap. No placeholder section links or fake contact form.

The unfinished foundation has `noindex, nofollow`. Remove it as an explicit launch task once real content is complete. No graduation date, experience, or project contributions are claimed. Font licensing is retained in `licenses/geist-OFL.txt`; the font package is bundled locally, with no external font request.

See PRODUCT.md, DESIGN.md, IMPLEMENTATION-PLAN.md, and DESIGN-SKILLS.md for context. No commits or pushes until Eric reviews the foundation.
