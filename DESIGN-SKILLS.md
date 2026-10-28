# Design skill integration

Verified 2026-10-28. Three project-local skill packages are installed under `.agents/skills`. Exact sources, paths and commit hashes are recorded in DESIGN-SKILLS.lock.json. Their SKILL.md files were compared byte-for-byte with pinned upstream files. Upstream licenses are retained in each package. No upstream executable or browser inspector has been run; installation verifies file presence, not runtime compatibility.

## Compatibility and verified official installation routes

- Emil: the requested emilkowalski/skill URL redirects to emilkowalski/skills. Its README documents `npx skills@latest add emilkowalski/skills`. Selected only skills/emil-design-eng, a SKILL.md package; the larger collection contains unrelated platform skills. Source: https://github.com/emilkowalski/skills
- Impeccable: README explicitly supports Codex. Official CLI route: `npx impeccable install --providers=codex --scope=project`. That full route also installs native hook configuration and may require hook trust. Here we installed only the repository's .agents/skills/impeccable package using Codex's bundled installer. This is a manual skill-package integration, not the full upstream CLI/hook installation. Its launcher can download a native engine on first use; that engine and hook behavior have not been tested. Source: https://github.com/pbakaus/impeccable
- Taste: README documents `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"` and a separate Codex plugin route. We copied skills/taste-skill as design-taste-frontend with the bundled installer. Scripts require Node 22+ and Chrome/Edge/Chromium for inspection; installed Node is v26.10.0, browser prerequisites remain unverified. Source: https://github.com/Leonxlnx/taste-skill

OpenAI documents repo-local discovery in .agents/skills from the working directory up to the repository root: https://learn.chatgpt.com/docs/build-skills . These project-local skills should be available on the next turn when Codex is working in this portfolio repository; this chat currently starts in a separate Documents/Codex directory, so automatic discovery here is not verified. Open the existing Desktop project in Codex for subsequent implementation; do not create another copy.

## Integration procedure used

Used the bundled Codex skill-installer with --repo, --path, --ref <pinned commit>, --method git and --dest .agents/skills. Taste additionally uses --name design-taste-frontend. This copies the complete selected skill folder, refuses existing destinations, and avoids executing third-party install scripts. No user-wide skills or hooks were installed.

## Project adaptation policy

The original user brief controls scope and design. Read PRODUCT.md, DESIGN.md and IMPLEMENTATION-PLAN.md before work. Preserve upstream packages and record intentional deviations in project documentation rather than silently editing the vendor files.

Use Emil for motion decisions, Impeccable for context/critique/quality review, and Taste for composition and screenshot review. They are overlapping guidance, not three independent redesign passes. User-selected cinematic direction and balanced motion override random style dealing or minimum animation counts. No content inventions to meet a skill's section or imagery quota. No requirement to finish the entire website in one pass overrides the user's incremental workflow.

Before using a package's runtime, read its relevant instructions and script behavior. Impeccable context may need additional local engine/cache access. Use supported browser tooling and report unavailable checks honestly. Current work is a research-based design proposal, not a completed Impeccable/Taste build or audit.
