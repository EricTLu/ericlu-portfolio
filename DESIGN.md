# Proposed design system — Software, revealed

Status: overall concept approved, 2026-10-28. Foundation implementation uses the palette below and self-hosted Geist. Full section compositions remain planned. Surface mode: Experience, with a clear route to project evidence and contact.

## Concept
Present Eric's software as an exhibition of things he has made. The cinematic effect comes from scale, pacing, and detailed views of real interfaces. The signature interaction lets a visitor switch a featured project between its visible interface and an explanation of how it works. This concept is conditional on receiving a real project; no fictional architecture or performance figures.

Borrow Apple's clarity of focal point and progressive disclosure. Retain a personal editorial voice and a conventional reading path. Avoid stock device mockups, floating neon objects, decorative code rain, invented dashboards, identical cards, skill percentages, and generic marketing claims.

## Visual tokens (starting values, validate in rendered UI)
| Role | Dark | Light |
| --- | --- | --- |
| Canvas | #101214 | #F3F4F2 |
| Surface | #1B1F22 | #FFFFFF |
| Primary ink | #F2F4F5 | #171B1D |
| Secondary ink | #ADB6BC | #4F5A61 |
| Accent | #A5D7C5 | #245C4A |

Spend accent on links, focus, selected state, and one meaningful interaction. Theme roles are semantic CSS variables; no ad hoc palette per section. Start from system theme, expose an accessible explicit switch, persist the preference, and initialize before paint. Review screenshots and contrast independently in both modes. Never simply invert project images.

Typography: shortlist a single expressive sans family, such as Geist Sans or an equivalent licensed grotesk; select after a real-content specimen. Use only required self-hosted WOFF2 weights with license retained. Body 18px desktop/16px mobile, 1.55 line height, 60–68ch measure. Hero approximately 64–144px fluid, section titles 36–64px; fit actual text at narrow widths and zoom. Tighten display tracking modestly. Use monospace only for actual code.

Layout: 12-column desktop, 6 tablet, 4 mobile; one consistent outer frame. Proposed gutter 24–64px desktop and 20px mobile; content cap 1440px. Spacing scale 4, 8, 12, 16, 24, 32, 48, 64, 96, 144. Section spacing 96–160px desktop, 64–96px mobile, adjusted for content. Composition may be asymmetric inside the frame. Avoid large empty screens. Square media; consistent restrained corner treatment for controls; no universal card container.

## Section compositions
- Home: large Eric Lu wordmark, factual Computer Science student descriptor, clear work link; eventually one authentic project view as focal media. Name and navigation remain readable without waiting for animation.
- About: editorial text beside a compact academic record; optional portrait only when provided. Personal details carry the voice.
- Projects: one full-width lead case study; subsequent projects vary between a split composition and a wide annotated artifact. Each has problem, contribution, engineering decision, evidence and working links. No repeated card grid. A visual/source explanation switch is the signature interaction, usable by keyboard and touch.
- Skills: concise capability groups with links to project evidence. No self-rated progress bars or logo wall.
- Experience: chronological readable entries with dates and contributions. Reserve an explicit draft placeholder until facts exist; include academic or community work only when verified.
- Contact: large, direct closing invitation and real contact links. Start with email and social links; a form requires a real delivery service and failure states.

## Motion contract
One signature sequence, then restrained feedback. Controls approximately 120–180ms; small transitions 180–240ms; editorial reveals 400–600ms maximum with short travel. Start with CSS for feedback and Motion for stateful choreography. Animate transform/opacity where practical and measure expensive effects. No scroll hijacking, custom cursor, mandatory intro, or hidden content awaiting scroll. User input can interrupt animation.

Reduced motion removes travel, parallax, pinning and autoplay while retaining all content and state feedback. Hover embellishments require fine pointer/hover support; no information is hover-only. Mobile uses a deliberate linear composition, not a shrunk desktop scene.

## Quality gates per section
Review at 390, 768 and 1440px plus narrow 320px and 200% zoom where meaningful. Keyboard-only navigation, visible focus, semantic headings, skip link, accessible names, and touch targets around 44px. Aim for WCAG 2.2 AA; measure contrast, never assert compliance from palette values alone. Review both themes and reduced motion in the production build. Test Safari and Chromium; verify on a physical phone when available.

Initial performance budgets: initial JS <= 180KB gzip, initial viewport media <= 500KB where practical, no baseline WebGL. Target LCP <= 2.5s, CLS <= 0.1 and INP <= 200ms; these are goals, not measured results. Lazy-load below-fold assets, reserve media dimensions, compress images, and use video posters. Lab testing before launch; field metrics require real traffic.

## Applying the design skills
Emil informs motion and interaction details; Impeccable informs composition critiques and quality reviews; Taste informs subject-specific art direction and screenshot-based iteration. User constraints win over conflicting skill defaults. Specifically: do not adopt Taste's automatic motion-count requirements or random direction changes at the expense of the pinned cinematic direction. Do not fabricate content or fetch unrelated stock imagery to satisfy visual fullness. Document any intentional deviation from automated style checks rather than pretending a check passed.
