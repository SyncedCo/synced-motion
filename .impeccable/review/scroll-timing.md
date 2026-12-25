# Scroll preview correction — 13 October 2026

The prototype's shared fixture layout collapsed production scroll ranges and clipped viewport-based masks. Media Expand initially had a 0.01 scroll span and a completely clipped starting image. Corrected presentation is recipe-specific; production recipe timings and authored fixtures are unchanged.

Verified corrections:

- Media Expand: viewport-sized sticky frame, positive starting aperture on desktop and phone, gradual expansion while fully in view. A 650-high iframe now has a 1300 scroll span; a 512-high phone iframe has a 1024 span.
- Pinned steps, chapters and product explainers: pin at viewport top and present active semantic states. Reduced motion exposes all states statically.
- Statement and founder scenes: sufficient scene height and sticky presentation for intermediate states.
- Scroll Exit: supported scene wrapper keeps the fading fixture visible over a meaningful range; midpoint opacity measured 0.4996.
- Horizontal scrub, snap and feature rail: enough document scroll space for complete travel. Final progress reached 1 and the final card was inside the clipped scene.
- Logo Reel: a labelled local synthetic strip genuinely overflows and moves.
- Reduced motion: explicit simulation and live OS preference changes collapse tall geometry to readable static layouts.

Regression checks use the actual preview DOM and iframe. Runtime-ready status alone is insufficient: check visible initial, intermediate and final states.

Final verification:

- `npm run test:prototype`: 14 passed. Log `/tmp/synced-motion-preview-timing-prototype-final.log`.
- `npm run check`: passed, including 118 unit tests and Flow/Motion checks. Log `/tmp/synced-motion-preview-timing-check-final.log`.
- `npm run test:browser`: 56 passed. Log `/tmp/synced-motion-preview-timing-browser.log`.
- Coordinator manually covered all 16 scroll recipes, then confirmed the corrected cases and desktop/phone Media Expand captures.
- `git diff --check`: clean. Source package code is unchanged. Work remains local and uncommitted.
