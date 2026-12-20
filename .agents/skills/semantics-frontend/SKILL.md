# SEMANTiCS Frontend Skill

## Project boundaries
- Work only in the `SanazAlpr/SemPrivate` repository.
- Keep the existing `sem` file untouched unless explicitly requested.
- Do not access or modify the official SEMANTiCS organisation repositories.

## Stack
- SvelteKit 2, Svelte 5, TypeScript, Vite.
- Static output through `@sveltejs/adapter-static`.
- Three.js for the 3D hero scene and GSAP/ScrollTrigger for restrained scroll motion.
- Use semantic HTML, responsive CSS and reduced-motion fallbacks.

## Design direction
- Editorial, contemporary conference identity.
- Bologna-inspired warm terracotta, sandstone and deep blue-green palette.
- Strong typography, generous whitespace, subtle technical linework and data-inspired motifs.
- The 3D scene should support the message rather than compete with the content.

## Implementation rules
- Preserve existing files and inspect before replacing.
- Keep components accessible and responsive.
- Respect `prefers-reduced-motion`.
- Avoid adding dependencies without a concrete need.
- Keep conference facts editable and do not invent dates, venues or submission deadlines.
- Run `npm run check` and `npm run build` before considering the work complete.
