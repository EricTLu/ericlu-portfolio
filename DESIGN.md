# Design system — Software, revealed

Status: “Inside the Interface” hero direction approved, 2026-10-28. Foundation and Home hero use the palette below and accepted self-hosted Geist typography. Phase 2 remains uncommitted for user review; About, Projects, Skills, Experience, and Contact compositions remain planned. Surface mode: Experience, with future routes to project evidence and contact.

## Concept
Present Eric's software as an exhibition of things he has made. The cinematic effect comes from scale, pacing, and detailed views of real interfaces. The implemented signature interaction lets a visitor switch a working Signal study between Interface and Structure, exposing the real computation behind its visible output. Future project-specific interface/structure views remain conditional on receiving verified project evidence; no fictional architecture or performance figures.

Borrow Apple's clarity of focal point and progressive disclosure. Retain a personal editorial voice and a conventional reading path. Avoid stock device mockups, floating neon objects, decorative code rain, invented dashboards, identical cards, skill percentages, and generic marketing claims.

## Visual tokens (implemented foundation and hero)
| Role | Dark | Light |
| --- | --- | --- |
| Canvas | #101214 | #F3F4F2 |
| Surface | #1B1F22 | #FFFFFF |
| Primary ink | #F2F4F5 | #171B1D |
| Secondary ink | #ADB6BC | #4F5A61 |
| Accent | #AEB4FF | #5053B5 |
| Exhibit | #15171E | #E8E9F1 |
| Plate | #20232E | #FFFFFF |
| Alternate plate | #1B1E28 | #F2F3F8 |
| Wave | #AEB4FF | #5659C9 |
| Stroke | #343849 | #D7D9E5 |

Spend accent on links, focus, selected state, and one meaningful interaction. Theme roles are semantic CSS variables; no ad hoc palette per section. Start in dark mode for first-time visits, expose an accessible explicit switch, persist the preference, and initialize before paint. Review screenshots and contrast independently in both modes. Never simply invert project images.

Typography: accepted self-hosted Geist Variable with sans-serif fallback and retained license. The implemented body uses `clamp(1rem, .95rem + .2vw, 1.125rem)` at 1.55 line height. The name uses `clamp(4.5rem, 7.7vw, 8rem)`, weight 500, line height 1, and -.04em tracking. On mobile it uses `clamp(4.5rem, 15vw, 7rem)`. The statement uses `clamp(2.5rem, 4.2vw, 4.3rem)` with -.035em tracking and 1.08 line height; mobile resolves to 2rem. Hero biography uses `clamp(1.125rem, 1.5vw, 1.4rem)` at 1.5 line height. Interest copy is 1rem with a 35–36ch measure. Readouts use tabular numbers. Use monospace only for the actual equation/code. Longer-form body measure of 60–68ch remains guidance for future sections.

Layout: the implemented shared frame caps content at 90rem with `clamp(1.25rem, 4.5vw, 4rem)` gutters. Home uses an asymmetric `.82fr 1.18fr` desktop split, a fluid 2–5rem gap, and 650px minimum height. At 67rem it tightens to `.8fr 1.2fr`; below 47.999rem it becomes one column with natural height and stacked inputs. Other sections should share the frame without inheriting the hero composition. The section-spacing token is `clamp(4rem, 8vw, 10rem)`; future compositions remain pending.

Depth comes from tonal surfaces and fine strokes, without shadows. The signal exhibit uses 1rem corners, interior plates .75rem, and selected controls .25rem; the foundation control-radius token is .375rem. Structure separates the plates with small opposite translations/rotations and reveals the equation. Do not generalize this instrument frame into a universal card container.

## Section compositions
- Home — implemented: large Eric Lu name, factual Stony Brook Computer Science descriptor and software interests, verified GitHub link, and working Signal study. Two native sliders control 1–8 cycles and amplitude 0–1 in .05 steps; 128 samples drive the SVG and calculated peak/RMS. Interface/Structure reveals the current equation; Reset restores defaults. Name and navigation remain readable without waiting for animation. This demonstrates real computation without claiming an unverified project. DrawingByDrew remains unrendered.
- Remaining section compositions below are planned, not implemented.
- About: editorial text beside a compact academic record; optional portrait only when provided. Personal details carry the voice.
- Projects: one full-width lead case study; subsequent projects vary between a split composition and a wide annotated artifact. Each has problem, contribution, engineering decision, evidence and working links. No repeated card grid. A visual/source explanation switch is the signature interaction, usable by keyboard and touch.
- Skills: concise capability groups with links to project evidence. No self-rated progress bars or logo wall.
- Experience: chronological readable entries with dates and contributions. Reserve an explicit draft placeholder until facts exist; include academic or community work only when verified.
- Contact: large, direct closing invitation and real contact links. Start with email and social links; a form requires a real delivery service and failure states.

## Motion contract
One signature sequence, then restrained feedback. Implemented feedback tokens are 160ms and 240ms with `cubic-bezier(.23, 1, .32, 1)`. The hero uses CSS entrances of 700ms for identity and 850ms for the exhibit, with short travel and initially visible content; these intentionally supersede the provisional 400–600ms reveal guidance for this surface. Plate transforms transition over 460ms. No Motion, GSAP, or Three.js dependencies are installed; introduce a library only for a concrete later need. Animate transform/opacity where practical and measure expensive effects. No scroll hijacking, custom cursor, mandatory intro, or hidden content awaiting scroll. User input can interrupt animation.

Reduced motion disables animation and transitions and removes the separated-plate transforms while retaining all content, the equation, and functional controls. Hover embellishments require fine pointer/hover support; no information is hover-only. Mobile uses a deliberate linear composition, not a shrunk desktop scene.

The header links only to implemented destinations. A compact Theme disclosure preserves Light, Dark, and System choices. Native buttons expose selected states; inputs retain labels and current accessible values. Focus uses a 2px accent outline with 5px offset.

## Quality gates per section
Review at 390, 768 and 1440px plus narrow 320px and 200% zoom where meaningful. Keyboard-only navigation, visible focus, semantic headings, skip link, accessible names, and touch targets around 44px. Aim for WCAG 2.2 AA; measure contrast, never assert compliance from palette values alone. Review both themes and reduced motion in the production build. Test Safari and Chromium; verify on a physical phone when available.

Initial performance budgets: initial JS <= 180KB gzip, initial viewport media <= 500KB where practical, no baseline WebGL. Target LCP <= 2.5s, CLS <= 0.1 and INP <= 200ms; these are goals, not measured results. Lazy-load below-fold assets, reserve media dimensions, compress images, and use video posters. Lab testing before launch; field metrics require real traffic.

## Applying the design skills
Emil informs motion and interaction details; Impeccable informs composition critiques and quality reviews; Taste informs subject-specific art direction and screenshot-based iteration. User constraints win over conflicting skill defaults. Specifically: do not adopt Taste's automatic motion-count requirements or random direction changes at the expense of the pinned cinematic direction. Do not fabricate content or fetch unrelated stock imagery to satisfy visual fullness. Document any intentional deviation from automated style checks rather than pretending a check passed.
