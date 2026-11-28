# Project rules: Sparta G Consultancy (Dubai) demo website

## Stack
Next.js (App Router), TypeScript (TSX), Tailwind CSS. Follow the existing structure. Do not upgrade packages, switch routers or add libraries without asking.

## Git
- All work stays on branch `aesthetic-1`. Never commit to main, never merge, rebase onto main, force-push or push unless I ask.
- Commit in small steps with clear messages.

## Design: quiet luxury, royal but simple
- Colors (use theme tokens, never hardcode hex in components): navy-950 #0B1626, navy-900 #12233A, gold-500 #C9A24B, gold-200 #E8D9AE, gold-700 #8A6A1F (gold text on light backgrounds), ivory #F8F5EE, ink #1A1F2B, muted #5B6475.
- Fonts: Cormorant Garamond for headings (one italic champagne word per heading), Inter for body. Load with next/font.
- Radius 2-6px. Thin 1px gold borders. No pill buttons, no glassmorphism, no emojis, no bright colors. Gold only for CTAs, icons, hairlines and one accent word.
- Motion: slow and subtle (fade-up 400-600ms, hover 200-300ms). Respect prefers-reduced-motion.
- Alternate navy and ivory sections, generous spacing (8px scale).
- Reuse existing components (Button, Container, SectionHeading, Card, PageHeader). Do not duplicate long class strings.

## Code rules
- Mobile first. Test mentally at 320, 390, 768, 1024, 1440 and 1920px.
- Use min-h-svh, not 100vh. Wrap hover effects for touch devices.
- Use logical utilities (ms-, me-, ps-, pe-, text-start) so RTL can be added later.
- Internal links use next/link. External, mailto, tel and WhatsApp links use <a>.
- Use next/image with alt text and sizes. Keep server components as server components; add "use client" only where needed.
- Strict TypeScript, no `any`.
- AA contrast. Never put gold-500 text on ivory.

## Content rules
- Do not rewrite, shorten or "improve" existing text unless I ask.
- Do not change business logic, routes, API calls or data fetching unless I ask.
- Sample copy must be believable and marked as sample in a comment.

## How to work (saves my limited credit)
- Do only what I ask. Edit only the files I name or that are clearly required.
- Do not re-audit the whole project or rewrite files that already work.
- Ask at most one question if truly blocked; otherwise decide and continue.
- After changes, list the files you changed in one short list.