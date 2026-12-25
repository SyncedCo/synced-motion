# Final all60 effect acceptance matrix

Actual frozen-source gate:227/227, desktop81/81, mobile73/73, reduced73/73. Recipe effect rows180/180 plus executed-copy/fallback/parameter/preference/contrast/seam checks39/39 and atlas UI8/8. Actual OS/pointer/viewport preconditions are asserted per test.

Command: `MOTION_DEMO_ROUTE=/gallery-rework-staging/ npx playwright test --config playwright.prototype.config.js`

Log: /tmp/synced-motion-rework-full-final-second.log. Raw report: /tmp/synced-motion-rework-final-results.json. Frozen hashes: /tmp/synced-motion-rework-final-sha256.txt. Source tests: test/prototype/gallery-rework.browser.js. Normal profiles prove actual early/partial/final material or real control transitions; reduced profile proves explicit readable static/functional states. Recipe-specific assertions in the source, not mount status, determine PASS.

| Recipe | Intended visible effect and trigger | Material acceptance criterion (normal; reduced uses meaningful readable fallback) | Desktop | Mobile | Reduced |
| --- | --- | --- | --- | --- | --- |
| reveal-rise | Content rises and fades on viewport entry | below threshold hidden/offset → partial rise → fully readable | PASS | PASS | PASS |
| reveal-stagger-cascade | List items enter in sequence on viewport entry | earlier item visibly ahead of later item, all settle | PASS | PASS | PASS |
| reveal-directional | Directional offset/fade on viewport entry | horizontal or vertical displacement shrinks while opacity grows | PASS | PASS | PASS |
| reveal-scale-in | Focal content gently scales/fades on viewport entry | positive visible scale between initial and final; full final bounds | PASS | PASS | PASS |
| reveal-clip-wipe | Media/content uncovered horizontally on entry | real clipped visual aperture grows, final media readable | PASS | PASS | PASS |
| split-lines-rise | Heading lines rise separately on entry | multiple lines, staggered visible positions, complete accessible heading | PASS | PASS | PASS |
| split-words-cascade | Heading words enter separately on entry | earlier words ahead of later words; final complete text | PASS | PASS | PASS |
| split-chars-shimmer | Character cascade on entry | partial character visibility → complete heading | PASS | PASS | PASS |
| typewriter-announce | Characters appear sequentially on entry/load | increasing visible character count, accessible complete text unchanged | PASS | PASS | PASS |
| text-highlight-sweep | Highlight material sweeps behind semantic phrase | colored background material starts narrow, grows behind readable phrase | PASS | PASS | PASS |
| scroll-parallax | Decorative image moves relative to static scene | image displacement relative to stationary scene at three scroll points | PASS | PASS | PASS |
| scroll-exit | Sticky content translates/fades while next scene arrives | visible initial/mid fade, final exit; keep corrected geometry | PASS | PASS | PASS |
| scroll-drift | Decorative layer drifts/fades over scene | substantial decorative shape moves/fades against fixed readable content | PASS | PASS | PASS |
| scroll-progress-meter | Material reading bar grows with local progress | colored bar width/scale grows at three positions, readable numeric label | PASS | PASS | PASS |
| scroll-depth-stack | Related depth cards rise/scale in sequence | staggered visible geometry/opacity, all cards settle | PASS | PASS | PASS |
| pinned-steps | Scroll changes active story panel and link | two or more distinct visible states; link state and panel match | PASS | PASS | PASS |
| pinned-statement | Oversized accent resolves into full statement/details | large accent → complete heading → visible details; no mobile unreadable overflow | PASS | PASS | PASS |
| pinned-founder-story | Statement resolves to metrics over two backdrops | visible heading then metrics; two actual backdrop materials change | PASS | PASS | PASS |
| pinned-chapter-crossfade | Scroll swaps matching chapter/media states | distinct chapter + matching real visual; intermediate transition material | PASS | PASS | PASS |
| pinned-product-explainer | Scroll swaps feature step/media state | distinct step + matching visual; all states visible during scroll | PASS | PASS | PASS |
| horizontal-gallery-scrub | Vertical scroll translates overflowing card rail | beginning, intermediate translation, final card inside viewport | PASS | PASS | PASS |
| horizontal-gallery-snap | Rail translates and settles to snap positions | intermediate wheel/scroll motion and card-aligned settle, complete travel | PASS | PASS | PASS |
| horizontal-feature-rail | Card rail translates with active feature labels | moving rail plus matching active material/label at three positions | PASS | PASS | PASS |
| horizontal-logo-reel | Oversize logo strip travels through visible scene | labeled complete strip moves; mobile bounds and readable reduced fallback | PASS | PASS | PASS |
| horizontal-comparison-slider | Range reveals after media over same before media | layered same-bounds distinct views at 15/50/85 via range keyboard/touch | PASS | PASS | PASS |
| media-expand | Narrow image aperture expands to full scene by scroll | S: image src absent; P: loaded original image visibly fills growing aperture | PASS | PASS | PASS |
| media-clip-reveal | Image revealed through growing clip on entry | loaded image's visible aperture grows, final full media | PASS | PASS | PASS |
| media-curtain-split | Two painted overlay halves shrink to reveal image | two colored halves cover same image bounds, shrink, expose loaded media | PASS | PASS | PASS |
| image-focus-pan | Loaded focal image pans/scales in clipped frame | loaded landmark visibly changes relative position at three scroll points | PASS | PASS | PASS |
| video-poster-play | Click plays real video, poster fades, native controls | readyState≥2, currentTime advances after click, rendered dimensions, poster disappears | PASS | PASS | PASS |
| hover-media-switch | Hover/focus swaps matching visual/caption | distinct real media on pointer and keyboard, only selected view visible | PASS | PASS | PASS |
| expand-panels | Hover/focus expands selected semantic panel | selected panel bounds expand and previous shrink after pointer/focus | PASS | PASS | PASS |
| hover-lift | Link/card rises on pointer/focus then returns | visible bounds shift upward on focus/pointer, return on leave | PASS | PASS | PASS |
| magnetic-action | Fine pointer attracts action inside bounded scene | action bounds follow two pointer positions and reset; touch static usable action | PASS | PASS | PASS |
| pointer-spotlight | Fine pointer moves decorative light under content | painted bounded spotlight follows pointer, content remains fixed/readable; touch static fallback | PASS | PASS | PASS |
| accessible-menu | Open/close native menu with entry/focus/Escape | visible panel entrance, first-item focus, Escape hides and restores trigger focus | PASS | PASS | PASS |
| dialog-overlay | Open native modal, entry, close/Escape focus restore | open and visible material, blocked background, keyboard close restores focus | PASS | PASS | PASS |
| nav-active-indicator | Visible underline/pill follows hovered/focused nav item | painted positive-area indicator aligns first/last item, intermediate movement | PASS | PASS | PASS |
| accordion-disclosure | Native summary reveals readable panel with entrance | keyboard opens, panel initially partially entering then visible; closes natively | PASS | PASS | PASS |
| command-palette | Native command dialog opens via control or Cmd/Ctrl K | readable sample commands, shortcut opens, typing/focus works, Escape returns focus | PASS | PASS | PASS |
| marquee | Seamless duplicated horizontal text loop | visible displacement over time, equal repeat halves, readable static reduced fallback | PASS | PASS | PASS |
| counter-value | Readable value counts from 0 to 60 on entry | observed numeric 0 < intermediate < 60; final literal 60 | PASS | PASS | PASS |
| progress-ring | Visible ring draws to bounded progress on entry | painted arc length grows through three observed states; label matches | PASS | PASS | PASS |
| ambient-float | Decorative visual gently moves in viewport | decorative visual bounds move between timed samples; fixed reading content remains | PASS | PASS | PASS |
| looping-logo-belt | Duplicated complete platform strip loops seamlessly | equal full copies, timed displacement, no seam gap and static readable reduced | PASS | PASS | PASS |
| flip-list-reorder | Button changes semantic list order with FLIP continuity | click actual control, distinct list order, moving item midpoint and final bounds | PASS | PASS | PASS |
| flip-card-to-detail | Button expands real detail with spatial continuity | initial compact geometry → in-flight larger bounds → visible expanded detail; second click collapses | PASS | PASS | PASS |
| flip-filter-grid | Filter removes items and remaining cards change spatial position | multi-card grid, filter reduces visible results and moves survivors through midpoint | PASS | PASS | PASS |
| flip-nav-indicator | Visible indicator moves between nav parents via FLIP | painted indicator travels between parent bounds, settles under target; keyboard works | PASS | PASS | PASS |
| layout-accordion-grid | Selected grid item expands and shifts neighbors | real [data-expanded] grid CSS changes geometry; intermediate FLIP bounds; collapse returns | PASS | PASS | PASS |
| svg-line-draw | Stroke line grows on entry | painted dash segment length grows to complete line | PASS | PASS | PASS |
| svg-path-morph | Button morphs visible triangle to circle and back | visible source path/shape bounds intermediate and final; final circle differs, reset triangle | PASS | PASS | PASS |
| svg-icon-state | Button morphs check to cross and back | visible stroked path changes midway and settles; pressed state matches | PASS | PASS | PASS |
| svg-orbit | Scroll moves subject along authored path | subject travels between distinct on-screen points, path static, final return/path position | PASS | PASS | PASS |
| svg-signature-reveal | Ordered signature strokes draw on entry | first stroke ahead of second, both full at end | PASS | PASS | PASS |
| page-load-hero | Local hero heading/action enter in hierarchy | title and action enter in sequence on Replay, no threshold scroll required | PASS | PASS | PASS |
| page-load-brand-mark | Actual local mark scales/rotates/fades at load | positive-area SVG mark visibly scales/rotates, surrounding copy fixed | PASS | PASS | PASS |
| route-fade | Control replaces outgoing route with incoming through fade | first page visible, control, visible outgoing fade/incoming fade, final second page | PASS | PASS | PASS |
| route-shared-media | Control moves shared media to new layout via FLIP | same loaded media moves/resizes through midpoint into distinct second layout | PASS | PASS | PASS |
| route-scroll-restore | Native demo control restores previously recorded scroll point | record meaningful reading position, navigate/scroll away, control restores actual iframe scrollY | PASS | PASS | PASS |

## Promoted local surface

The tested consumer files are now in `example/gallery-prototype/` at `http://127.0.0.1:5174/gallery-prototype/`. Thirteen files were copied with byte parity; the only two module changes map the staging palette import to the canonical palette import. Generated palette rules are byte-identical beneath the header comment. Owned staging directory, palette file and scratch config were removed. Existing fonts and other incumbent work were preserved.

Post-promotion verification passed:

- `npm run check`: exit 0, including 118 unit tests, Flow freshness/lint/doctor, build/declarations/budgets, generated docs, recipe registry, Motion doctor and MCP handshake.
- All 60 exact-port previews: loaded real media, correct recipe, no browser/HTTP/resource errors. This is route/resource proof; the effect proof is the 180 recipe/profile rows above.
- 28 real-browser effect/copy/preference/focus checks at exact port 5174 across desktop/mobile/reduced: all passed, no skips or flaky results.
- Three additional profile checks at exact port 5174 cover controls, spotlight heading and badge contrast in all three palette studies: all passed.
- Core browser suite after the minimal reduced-menu fix: 57/57 passed. Independent representative QA and its 16 targeted fixed-finding checks passed.

Logs: `/tmp/synced-motion-promoted-check.log`, `/tmp/synced-motion-exact-route-resources.json`, `/tmp/synced-motion-original-validation.log`, `/tmp/synced-motion-original-contrast.log`, `/tmp/synced-motion-rework-core-browser-final.log`. Source parity manifest: `/tmp/synced-motion-promoted-files.json`. Independent QA: `/tmp/synced-motion-independent-qa/review.md`.

## Scope and limitations

The consumer demos now supply actual media, painted materials, layout states, native controls and application-owned events. Preview and Copy use the same markup, CSS and controller/presentation functions. One internal package fix restores documented reduced-menu immediate focus, visibility and Escape behavior; the normal timeline and public API remain unchanged.

Existing package limitations remain: differently sized nav items expose a nav-indicator scaling issue, so this demo uses equal-sized tabs; hover/expand/step cleanup retains some presentation state, so the copied consumer presentation disposer restores its authored state. This is local demo acceptance, not a claim of package-wide correctness.

Coverage is installed Chrome, mobile touch/viewport emulation, and actual browser media-preference emulation. Other browser engines and physical devices were not tested. Static ARIA/name checks and representative axe scans are bounded accessibility evidence. All three colour studies remain proposals.

Delivery is local and uncommitted. No staging, commit, push, publication or deployment occurred.
