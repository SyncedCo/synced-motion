---
version: 1
slug: "example-gallery-prototype-index-html"
primary_target: "example/gallery-prototype/index.html"
related_targets: []
---

# Motion gallery prototype

Visitor mode: Experience. Target: `example/gallery-prototype/index.html`.

Scott confirmed visual browsing first and a working local prototype. Deliver a reviewable proposal using the complete real registry, without replacing the existing gallery or shared showcase identity. Three palette studies remain selectable in the prototype; none is a confirmed production palette.

## Direction contract

THESIS: A creative reference pinboard where motion examples lead immediately, and one selected recipe opens into a generous live stage. The current introductory essay and empty inspector no longer consume the opening.

OWN-WORLD: A flat, precise studio sample board with large visual posters, short descriptive names, clear family navigation, and quiet separators. Paper Lab is the initial colour study: parchment, graphite, cobalt, tomato. Signal Studio uses blue-black, bone, vermilion, sky. Night Spectrum uses aubergine, lavender, citron, blue. All are proposals, kept in central Flow configuration as optional prototype palettes; the existing default theme stays as authored.

STORY: Scan all sixty recipes, narrow by intent or family, open one actual animation, replay or interact with it, tune bounded parameters, and copy the markup. Technical contracts unfold after the visual experience.

FIRST VIEWPORT: Compact brand/navigation, a short gallery title beside a palette selector, search and compact family navigation, then substantial visual recipe posters. No empty permanent inspector. The selected detail view gives the real preview most of the space and places Replay adjacent to it. Mobile shows a visual example in the opening and restores the originating item's position on return.

FORM: Creative reference pinboard, grounded candidate 4, seed fe74dd37. Other grounded references considered: type specimen sheet, animation-cel contact sheet, showreel screening room, kinetic poster index, flipbook library, and illustrated motion field guide. The prototype is the review mechanism; colour choice remains open.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Scope and constraints

- New local prototype route and optional palette definitions; preserve existing gallery URLs, parameters, runtime APIs, and default Flow configuration behaviour.
- Use all sixty real recipes and their actual fixture/runtime preview. Distinguish authored browse illustrations from the actual live preview.
- One live runtime/iframe at a time; explicit cleanup, reduced-motion simulation, keyboard controls, and scroll/focus restoration.
- Use sf-* primitives and central tokens; no Tailwind or optional-plugin imports into the core. No new recipe definitions needed.
- No stage, commit, push, publish, or deploy.
