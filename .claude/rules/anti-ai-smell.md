# Anti "AI-smell" rules

Concrete rules so UI, copy, and code match this repo instead of looking machine-generated.
When in doubt, open the referenced file and copy the existing pattern.

## UI / design
The design system is defined in `src/app/globals.css` and demonstrated in
`src/app/[lang]/page.tsx`, `src/components/ui.tsx` and `src/components/Header.tsx`. Stay inside it.

- **Use the brand palette only.** Colors come from tokens (`ink`, `body`, `cream`, `cream-2`, `sand`,
  `violet` = plum on the site, `night`, `lavender`, `line`, `ob`/`ps`/`ac`/`ip` and their `-ink` tones);
  the site redefines their values under `html.site`. Never introduce new hex values and never use gradients.
- **Site: elegant and square.** No rounded corners, no shadows, no pills: 1px `line` rules, white bordered
  cards, grids split by hairlines, ivory and white sections, dark `night` panels with a brass (`orange`) button.
  Square buttons. Use `rounded-card`/`rounded-pill` (0 on the site) in components shared with the portal.
- **Photos only from `src/content/photos.ts`** (Pexels, work situations), through `Photo`/`PhotoBand`; never
  presented as our team, clients or testimonials, alt text describes the scene in both languages.
- **Keep it serious: no decoration.** No doodles, blobs, rings or stickers; colour is used
  sparingly (code tints on glyph squares, highlights and initials tiles), never green or teal, neither
  childish pastels nor dead greys. Graphics show pieces of the method (interview fragments, code chips,
  the report, `ProductGlyph`) on ivory or tinted panels.
- **Annotation stays.** `Evidence` highlights a phrase and adds its code in a small square mono tag; use it
  sparingly, only where the code fits the meaning. Section labels are a short rule + text (`Section`).
- **No emoji** anywhere — in titles, copy, or labels. Iconography is inline SVG only
  (`src/components/portal/icons.tsx`, `src/components/graphics.tsx`, `ui.tsx`); no icon library.
- **Section rhythm**: `Heading` (optional label) with a Newsreader headline, then ruled lists, hairline
  grids, `<details>` rows or a dark `bg-night` panel — mapping over `src/content` data. Alternate white and
  ivory sections; close pages with `CtaBand`.
- **Intentional typography.** Newsreader for headlines (weight 400, tight), Instrument Sans for text,
  no monospace on the site (portal only), via `next/font`; fluid sizes with `clamp()`. No uppercase tracked labels.
- **Asymmetry where it earns it.** Uneven grids (`lg:grid-cols-[1.25fr_1fr_1fr]`, mosaic tiles),
  not everything centered in equal thirds.
- Prefer composing the primitives in `src/components/ui.tsx` over bespoke wrappers.

## Copy / content
- Match the existing voice: plain, concrete, slightly austere, in **Italian** — e.g. "fatti,
  non opinioni", "ogni conclusione ha la sua prova". See `src/content/shared.ts` and `src/content/home.ts` (Italian and English).
- **No marketing filler** ("Unlock your potential", "Empower your team", "Rivoluziona…"). State
  what happens and what the client receives.
- **No fake placeholder** text dressed up as real content, and no lorem ipsum. If real copy
  isn't known, ask — don't invent product claims.
- Don't turn everything into bullet lists. Prose, tile grids, and definition-style blocks
  are all used deliberately; pick what fits.

## Code
- **Follow existing patterns first.** Named exports for components/helpers, default export for
  pages. Server Components by default; `"use client"` only when hooks/interactivity require it.
- **No comments that restate the code.** Existing comments explain *why* / domain rules (see
  `src/lib/portal.ts`); match that — or write none.
- **No premature abstraction** and **no catch-all `utils` dumping ground**. Domain data lives in
  `src/lib/{site,portal}.ts`; add there or create a focused, named module.
- **No try/catch-everywhere and no silent fallbacks.** This is static content — let real errors
  surface; don't swallow them or return fake defaults.
- **No `// TODO: implement`** stubs. Finish the change or leave it out. (Existing `// TODO:`
  notes with a real question, like confirming an email, are fine.)
- Reuse the token/utility system; don't hardcode styles a token already covers.

## Accessibility & performance (baseline, not negotiable)
- Semantic HTML and landmarks: real `header`/`nav`/`main`, `aria-label` on nav, `aria-current`
  for active links, `aria-expanded`/`aria-controls` on toggles — as in `Header.tsx`/`Shell.tsx`.
- Preserve the skip-link and `focus-visible` rings defined in `globals.css`; every interactive
  element must be keyboard-reachable with a visible focus state.
- Maintain contrast against `ink`/`paper`; the code-color backgrounds are light by design.
- Keep JS off the client unless needed — prefer Server Components; don't add client state for
  static content.
- Images/graphics are inline SVG with `aria-hidden` where decorative; if raster images are ever
  added, use `next/image`, not `<img>`.
