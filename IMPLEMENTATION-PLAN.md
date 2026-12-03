# Incremental implementation plan

## Repository verification — 2026-10-28
The supplied directory initially contained only `.git`. Local HEAD is unborn on `main`, with no commits or working files. Origin fetch/push URL is `https://github.com/EricTLu/ericlu-portfolio.git`. Branch configuration tracks `origin/main`. An authenticated network-capable `git ls-remote --symref origin` completed with no refs: the remote is empty. The initial `[gone]` status reflects the absent remote branch before a first push. No reconnection, reset, merge, or history rewrite is necessary. Read access is verified; push permission has not been exercised.

## Architecture proposal
Scaffold the Vite React TypeScript template directly in the existing directory after the planning checkpoint. Inspect the scaffold's handling of a nonempty directory; preserve these docs and skill files. Never use an overwrite option blindly.

- Runtime: react, react-dom, motion (imports from motion/react).
- Tooling: TypeScript, Vite, @vitejs/plugin-react, tailwindcss and @tailwindcss/vite. Use a lockfile and compatible stable versions checked at installation time.
- Styling: Tailwind utilities with semantic CSS variables and shared typography/spacing/motion tokens. Small custom CSS compositions are expected.
- Tests when behavior exists: Vitest/Testing Library for theme and interactive logic, browser checks for navigation, project controls, reduced motion and layout. Use accessibility tooling plus manual review.
- GSAP only if an approved scroll sequence needs timeline coordination beyond CSS/Motion. Never have both libraries animate the same property on the same element.
- Three.js/React Three Fiber only for a meaningful project demonstration, dynamically loaded with a static fallback. No decorative 3D baseline.
- Start with one anchored page. Add routing when genuine case-study pages exist. No CMS, global state library, backend or contact service until content/workflow needs it.

Proposed structure inside the project root:

```text
src/
  app/           # app shell and theme management
  components/    # shared controls, navigation, media, section layout
  sections/      # Home, About, Projects, Skills, Experience, Contact
  content/       # typed, verified portfolio data, explicit draft status
  styles/        # theme tokens, typography and base styles
  hooks/         # narrowly reusable behavior
  assets/        # optimized project images and licensed fonts
public/          # social preview, favicon, approved resume
```

Separate content from presentation. Draft entries carry explicit placeholder status; do not publish them as facts. Shared components establish behavior and tokens, not identical section layouts. Keep significant animation within its owning section; clean up observers and listeners.

## Phases and review checkpoints
1. Planning and skills: verify Git, pin skill copies and provenance, record brief, propose design system and content checklist. Current phase ends here.
2. Foundation: create Vite app at root, theme initialization/switch, typography specimen, responsive frame, navigation and accessibility baseline. Review light/dark specimens before a full section.
3. Home only: implement a coherent hero with truthful content and one visual concept. Review desktop/mobile/reduced motion before continuing.
4. About: add supplied bio and education; review typography and reading rhythm.
5. Projects: build one case study using supplied evidence, refine its interaction, then compose the remaining projects individually. Review performance before adding advanced animation dependencies.
6. Skills, then Experience: separate content and layout review for each; ground every claim in supplied facts.
7. Contact: working contact links, optional resume, footer and metadata; verify all destinations.
8. Whole-page refinement: screenshot critique, theme consistency, keyboard and screen-reader checks, touch/Safari checks, production build, link checks, asset/license review and performance measurement. Remove draft placeholders before launch.
9. Deployment: choose host and domain, configure base path/fallbacks for that host, then preview and publish when requested.

Each phase produces a small reviewable diff and focused commit after checks. Proposed initial commit: docs: establish portfolio direction and design skills. Subsequent commits follow section boundaries. Stage specific files; do not commit node_modules, dist, local caches, screenshots, secrets or resumes with unapproved private details. Never force push main. No commit or push was made during planning.

## Official technical references
- https://vite.dev/guide/
- https://tailwindcss.com/docs/installation/using-vite
- https://motion.dev/docs/react


## Foundation checkpoint — 2026-10-28
Eric approved the overall direction and requested Foundation (called Phase 1 in the follow-up). Foundation implementation and validation are complete; see FOUNDATION-VALIDATION.md. Full section implementation remains pending. Do not commit or push until Eric reviews this checkpoint.


## Cinematic homepage checkpoint — 2026-10-28
Foundation committed locally as a66d9b6 after authorization. Phase 2 implements the approved Inside the Interface hero with a real signal calculation, blue-violet themes and compact theme picker. Other website sections remain unimplemented. Phase 2 changes must remain uncommitted until reviewed; do not push.
