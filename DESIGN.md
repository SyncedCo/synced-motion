---
name: "Synced Motion"
description: "Example UI system with a scoped local gallery study."
colors:
  default-background: "oklch(16% 0.025 255)"
  default-foreground: "oklch(96% 0.012 82)"
  default-muted: "oklch(70% 0.018 240)"
  default-surface: "oklch(20% 0.027 252)"
  default-surface-inset: "oklch(13% 0.026 256)"
  default-border: "oklch(100% 0 0 / 0.13)"
  default-primary: "oklch(68% 0.1 181)"
  default-primary-foreground: "oklch(16% 0.025 255)"
  default-accent: "oklch(74% 0.11 75)"
  study-paper-background: "oklch(96% 0.018 82)"
  study-paper-foreground: "oklch(22% 0.025 258)"
  study-paper-muted: "oklch(48% 0.025 258)"
  study-paper-surface: "oklch(99% 0.008 82)"
  study-paper-surface-inset: "oklch(18% 0.025 258)"
  study-paper-primary: "oklch(51% 0.19 258)"
  study-paper-primary-foreground: "oklch(99% 0.008 82)"
  study-paper-accent: "oklch(64% 0.2 34)"
  study-paper-prototype-poster-ink: "oklch(94% 0.018 82)"
  study-signal-background: "oklch(13% 0.025 255)"
  study-signal-foreground: "oklch(95% 0.018 82)"
  study-signal-muted: "oklch(72% 0.02 245)"
  study-signal-surface: "oklch(18% 0.03 255)"
  study-signal-surface-inset: "oklch(9% 0.02 258)"
  study-signal-primary: "oklch(68% 0.2 34)"
  study-signal-primary-foreground: "oklch(12% 0.02 255)"
  study-signal-accent: "oklch(78% 0.12 220)"
  study-signal-prototype-poster-ink: "oklch(95% 0.018 82)"
  study-night-background: "oklch(14% 0.035 315)"
  study-night-foreground: "oklch(91% 0.035 305)"
  study-night-muted: "oklch(70% 0.035 305)"
  study-night-surface: "oklch(19% 0.045 315)"
  study-night-surface-inset: "oklch(10% 0.03 315)"
  study-night-primary: "oklch(83% 0.18 120)"
  study-night-primary-foreground: "oklch(14% 0.035 315)"
  study-night-accent: "oklch(72% 0.17 250)"
  study-night-prototype-poster-ink: "oklch(94% 0.025 305)"
typography:
  default-body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.9617rem + 0.1701vw, 1.125rem)"
    lineHeight: 1.5
  study-display:
    fontFamily: "'Archivo Prototype', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 6vw, 5.8rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 112"
  study-headline:
    fontFamily: "'Archivo Prototype', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 7vw, 5.8rem)"
    fontWeight: 700
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  study-title:
    fontFamily: "'Archivo Prototype', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1.1369rem + 0.2806vw, 1.4063rem)"
    fontWeight: 700
    lineHeight: 1.05
  study-body:
    fontFamily: "'Archivo Prototype', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.9617rem + 0.1701vw, 1.125rem)"
    lineHeight: 1.5
  study-label:
    fontFamily: "'Archivo Prototype', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(0.8333rem, 0.8129rem + 0.0907vw, 0.9rem)"
    fontWeight: 700
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", monospace"
rounded:
  md: "0.5rem"
  lg: "0.75rem"
  xl: "1rem"
  full: "999rem"
spacing:
  3xs: "clamp(0.25rem, 0.2404rem + 0.0425vw, 0.2813rem)"
  2xs: "clamp(0.5rem, 0.4809rem + 0.085vw, 0.5625rem)"
  xs: "clamp(0.75rem, 0.7213rem + 0.1276vw, 0.8438rem)"
  s: "clamp(1rem, 0.9617rem + 0.1701vw, 1.125rem)"
  m: "clamp(1.5rem, 1.4426rem + 0.2551vw, 1.6875rem)"
  l: "clamp(2rem, 1.9235rem + 0.3401vw, 2.25rem)"
  s-l: "clamp(1rem, 0.6173rem + 1.7007vw, 2.25rem)"
components:
  button-primary:
    backgroundColor: "{colors.default-primary}"
    textColor: "{colors.default-primary-foreground}"
    rounded: "{rounded.md}"
    padding: "0.625rem var(--sf-space-s)"
    height: "2.625rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.default-foreground}"
    rounded: "{rounded.md}"
    padding: "0.625rem var(--sf-space-s)"
    height: "2.625rem"
  input:
    backgroundColor: "{colors.default-surface}"
    textColor: "{colors.default-foreground}"
    rounded: "{rounded.md}"
    padding: "0 var(--sf-space-s)"
    height: "2.625rem"
  study-family-chip:
    backgroundColor: "transparent"
    rounded: "{rounded.full}"
    padding: "0 var(--sf-space-s)"
    height: "2.6rem"
  study-recipe-card-paper:
    backgroundColor: "{colors.study-paper-surface}"
    textColor: "{colors.study-paper-foreground}"
    rounded: "{rounded.lg}"
    padding: "var(--sf-space-s)"
  study-live-stage-paper:
    backgroundColor: "{colors.study-paper-surface-inset}"
    rounded: "{rounded.xl}"
    width: "100%"
---

# Design System: Synced Motion

## Overview

**Creative North Star: "Studio Sample Board (local gallery study)"**

Synced Motion is an animation package; its shared example UI is currently a dark technical theme with teal actions, warm neutral text, and amber accents. This document records that incumbent system and a separate, implemented local gallery study. It does not approve a new company palette or replace the current showcase or gallery.

The local study is a flat studio sample board: sturdy Archivo type, geometric recipe illustrations, quiet separators, and visibly distinct interactive states. Paper Lab is the initial display setting; Signal Studio and Night Spectrum are equally provisional alternatives. The reusable form and interaction rules below describe the code at example/gallery-prototype/, and apply only there until Scott approves a wider adoption.

**Key Characteristics:**

- A preserved incumbent dark theme and three explicitly scoped palette proposals.
- Flow primitives and semantic tokens own appearance; Motion owns orchestration.
- Flat illustrated samples, readable type, native controls, and visible keyboard focus.

Evidence: [central Flow configuration](synced-flow.config.mjs), [generated incumbent theme](example/synced-flow.generated.css), [incumbent gallery](example/gallery/gallery.css), [prototype styles](example/gallery-prototype/prototype.css), [live-stage styles](example/gallery-prototype/preview.css), and [surface direction](.impeccable/surfaces/example-gallery-prototype-index-html.md). Frontmatter is an exact token snapshot: default-* is incumbent, study-* is normative only within the implemented local proposal. The configuration remains the source of truth. Component colour samples use the incumbent theme unless their name explicitly identifies a study; all live controls bind to active Flow roles.

## Colors

The incumbent theme uses blue-black surfaces, warm pale ink, a subdued teal action accent, and amber supporting colour. The local study retains the same semantic roles while exploring three distinct colour characters.

### Primary

- **Incumbent teal:** primary actions, links, active states, and related focus treatment on existing surfaces.
- **Paper Lab cobalt:** action colour in the initial light study.
- **Signal Studio vermilion:** action colour against a blue-black study.
- **Night Spectrum citron:** action colour against an aubergine study.

### Secondary

- **Incumbent amber:** supporting illustration colour.
- **Paper Lab tomato, Signal Studio sky, Night Spectrum blue:** supporting illustration and selection colours in their respective studies. They are proposals, not approved shared brand accents.

### Neutral

- **Incumbent warm ink and blue-black:** text, page background, surfaces, and recessed preview regions.
- **Paper Lab parchment and graphite:** light reading surfaces paired with dark poster and stage regions.
- **Signal Studio bone and blue-black:** light text on layered dark surfaces.
- **Night Spectrum lavender and aubergine:** light text on layered purple surfaces.
- **Dedicated poster ink:** readable text on each study's recessed poster and code backgrounds. The complete placeholder, border, link, ring, soft-accent, and six categorical roles are defined in the central configuration and emitted into the scoped sheet; this document records the reused core roles rather than copying every available token.

### Named Rules

**The Palette Boundary Rule.** Keep default-* tokens on existing surfaces. study-* tokens describe the local proposal only; changing the production palette requires a separate decision.

**The Semantic Seam Rule.** Use the active Flow colour roles and final states. Motion recipes do not choose colours, fonts, spacing, or layout.

Palette selection is implemented by data-prototype-palette on the local document and preview. [The generated sheet](.generated/gallery-prototype-palettes.css) must be generated, not edited by hand. No colour study is selected for production. Any synthetic tonal ramps in the sidecar are swatch aids, not additional shipped tokens.

## Typography

**Incumbent body:** Inter with a UI sans fallback. The current showcase also carries surface-specific system-serif display treatment; that is historical evidence, not a prescription for new work.

**Local study display and body:** Archivo Prototype, the upright variable Archivo file bundled under SIL Open Font License 1.1. [Font provenance and licence](example/gallery-prototype/fonts/README.md) apply to this local study only. Its fallback is UI sans.

**Code:** the existing UI monospace stack.

### Hierarchy

- **Display:** bold, tightly set gallery title; the prototype uses the frontmatter display role and a wider variable-font setting.
- **Headline:** bold selected-recipe title, with its own slightly tighter leading.
- **Title:** bold card names on Flow step 1, with compact leading.
- **Body:** Flow step 0 with the inherited body leading. Lead descriptions use step 1; supporting text is muted rather than reduced to decorative captions.
- **Label:** Flow step -1 and bold weight for real field labels, status, and recipe metadata. Labels keep ordinary sentence case.
- **Code:** a separate monospace face in horizontally scrollable blocks.

At the local small-screen breakpoint, the gallery title becomes clamp(2.65rem, 13vw, 4rem), and the deck returns to body size. Decorative specimen lettering inside posters is illustration content, not another UI type ramp.

### Named Rules

**The Working Face Rule.** The local study uses the licensed, self-hosted Archivo file for display and body; code retains the monospace stack. Its fallback stack preserves readable content while the font loads.

## Layout

The incumbent Flow configuration has a standard container maximum of 92rem and a fluid small-to-large gutter. The local main uses Flow's wide-container primitive (108rem) and the same gutter token. The local style layer supplies a responsive sample grid and generous stage geometry without redefining the Flow spacing scale.

The implemented local sample grid is four columns above 72rem, three at 72rem and below, two at 54rem and below, and one at 40rem and below. Tool and detail columns stack at 54rem. Posters use a 4:3 frame, becoming 16:9 at 40rem. The title/palette pairing also stacks at 40rem. These are gallery-study breakpoints, not global defaults for every example.

Internal spacing repeats the Flow 3xs, 2xs, xs, s, m, and l steps; gaps and component padding follow the fluid values in frontmatter. The local live stage fills its container and has a minimum block size of min(65vb, 48rem), with a 32rem minimum at the small breakpoint. Scroll-triggered fixture contexts get a scrollable preview document rather than animating the outer browsing page.

The gallery's browse-to-stage composition, search/filter behaviour, and first viewport belong to the [surface brief](.impeccable/surfaces/example-gallery-prototype-index-html.md), not a global requirement for future product pages.

## Elevation & Depth

The local sample board is flat at rest: semantic surface tones, quiet one-device-pixel separators, and geometric poster strokes supply depth. It has no cast shadows on cards or the live-stage shell. The inherited primary Flow button retains its small ambient shadow and hover rise; this is a control affordance, not a board-wide elevation system. Keyboard focus uses explicit outlines or rings. The incumbent gallery retains its existing active-card glow; the local study does not promote that glow into a general rule.

### Named Rules

**The Flat Sample Rule.** The local study separates samples with tone and strokes. Focus rings communicate interaction; illustrated offsets communicate a recipe concept rather than physical elevation.

## Shapes

Controls and code blocks use the medium Flow radius, illustrated sample cards and disclosures use the large radius, and the live-stage shell and fixture panels use the extra-large radius. Family filters and fixture context notes use the full pill radius. Separators use intentional 1px strokes; poster diagrams use stronger rem-based strokes and their own recipe geometry. Circles, clipped panels, offsets, rails, and arrows inside the authored illustrations depict motion concepts and are not general component silhouettes.

## Components

### Buttons

Compact Flow controls keep native behaviour. Primary Replay uses the active primary/primary-foreground pairing; Open stage and copy actions use the outline variant. Both use the existing medium control radius, a minimum height of 2.625rem, and Flow small horizontal padding. Primary hover uses primary-hover with a small rise; outline hover uses surface-alt. Flow focus outlines and rings remain visible. Disabled controls retain their inherited dimmed state; the reduced-motion checkbox is disabled when the operating system already requires reduction.

### Inputs / Fields

Search, palette selection, and parameter controls use Flow fields, ordinary visible labels, semantic surfaces, one-device-pixel borders, and medium corners. The palette select uses the native form control with the inherited CSS chevron. Hover strengthens the border; focus uses the ring role. The study's dedicated placeholder role overrides the inherited subtle colour to keep search text legible. Parameters follow the real recipe's enum, boolean, numeric bounds, or text contract; no extra visual error vocabulary was added by this study.

### Chips

Family filters are native buttons in a horizontally scrollable group. Their default is transparent with a semantic border; hover and focus change the border to primary. Selection is expressed by aria-pressed and a filled primary treatment, not by colour alone. Their minimum block size is 2.6rem, with Flow small horizontal padding and pill corners.

### Cards / Containers

Each local recipe card is a real link with a strong visual illustration, ordinary recipe title, intent, family, and performance label. Its illustration is decorative for assistive technology; the accessible text and link carry the meaning. Hover changes the border to primary and keyboard focus adds a soft-accent ring. The card body uses Flow small padding. Browse illustrations are explicitly identified as illustrations and open the actual live runtime.

### Navigation

The local header has a compact text wordmark, a local-prototype context label, and a link to the current gallery. At 40rem, the context label is hidden while navigation remains usable. Returning from a selected recipe restores the originating link's focus and previous scroll position; browser history preserves local recipe and filter state. These behaviours are implemented in main.js, not simulated by the component snippets.

### Disclosures and live stage

Native details/summary panels reveal parameters, integration code, and accessibility contracts below the stage. They use flat semantic surfaces, quiet borders, large corners, and Flow small padding. The selected stage mounts one production recipe and its actual fixture in one iframe, supports replay, and destroys the runtime on disposal. The top toolbar reports loading or preview status beside Replay. The standalone stage inherits the selected palette.

Reduced motion follows the system preference; explicit simulation can also request reduction. The prototype's transitions collapse under the preference, while recipe runtime behaviour follows each recipe's declared contract. Copy actions report success or select the text with manual-copy guidance when clipboard access is unavailable. The JavaScript-free page retains navigation and a visible notice directing people to the recipe reference; it does not claim that the dynamic atlas works without JavaScript.

## Do's and Don'ts

### Do:

- **Do** keep palette definitions and prototype font choices in synced-flow.config.mjs; regenerate the scoped palette sheet through npm run prototype:palettes.
- **Do** use Flow primitives and the existing fluid spacing scale before adding local CSS.
- **Do** keep illustrations labelled as illustrations and reserve actual motion for the selected live stage.
- **Do** retain native links, buttons, labels, details, visible focus, reduced motion, and runtime cleanup.

### Don't:

- **Don't** apply the gallery study's colours or Archivo face to the current showcase or gallery as an implied brand decision.
- **Don't** make Synced Flow a dependency of the Motion package or let recipe code write visual styling.
- **Don't** turn a fixture's decorative geometry, inherited showcase eyebrow, or system display fallback into a reusable rule for new surfaces.
- **Don't** substitute a static illustration for the production recipe preview or mount all recipe runtimes while browsing.
