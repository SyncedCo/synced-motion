# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Designers and developers browsing motion examples, trying an animation, and copying what they need to use it. Scott confirmed visual browsing as the gallery's first priority on 13 October 2026.

## Product Purpose

Synced Motion provides accessible, framework-neutral web animation through registered recipes and semantic `data-motion-*` attributes. The gallery makes the actual visual behaviour discoverable, then supports inspection and bounded tuning.

## Capabilities and Constraints

- The current registry contains seventy production recipes across fourteen families.
- Real previews, parameter controls, replay, reduced-motion simulation, recipe contracts, and markup/integration copying are existing capabilities.
- Motion orchestration belongs to Synced Motion. Styling, layout, tokens, and final states belong to the consuming design system. The examples use Synced Flow; the package remains independent of it.
- Keep keyboard semantics, usable no-JavaScript content, reduced-motion behaviour, and deterministic cleanup.
- Preserve the `data-motion-*` vocabulary and optional-plugin boundaries.
- This design task starts with a working local prototype. Publishing and a final shared brand-palette change are outside the confirmed scope.

## Brand Commitments

Keep the Synced Motion name. Scott requested new colour-palette ideas; the final palette and whether it extends beyond the gallery remain undecided.

## Evidence on Hand

`README.md`, `AGENTS.md`, the real registry in `src/recipes/`, and the current gallery and fixture previews in `example/gallery/`. The catalogue provides actual product demonstrations rather than commercial claims.

## Product Principles

- See the motion before studying its implementation.
- Let people browse, try, then copy.
- Preserve the real recipe contract and accessibility behaviours.
- Keep expensive animation work bounded while browsing the complete catalogue.
