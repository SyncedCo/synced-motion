export const demoStyles = `
html[data-demo-scroll-restore] { scroll-behavior: auto; }
.demo-lines { white-space: pre-line; }
[data-demo-detail] .demo-shared-layout { grid-template-columns: 1fr; }
[data-demo-detail] [data-demo-shared-compact] { display: none; }
.demo-shared-layout [data-demo-shared-expanded] > h2 { font-size: clamp(1.8rem, 4vi, 3rem); }
.demo-wrap, .demo-wrap *, .demo-wrap *::before, .demo-wrap *::after { box-sizing: border-box; }
.demo-wrap { min-inline-size: 0; color: var(--sf-colour-foreground, CanvasText); inline-size: min(100%, 52rem); margin-inline: auto; }
.demo-wrap :is(h1, h2, h3, p, figure) { margin: 0; }
.demo-wrap :is(h1, h2) { font-family: var(--sf-font-display, sans-serif); font-size: clamp(1.8rem, 6vi, 4rem); line-height: 1.05; letter-spacing: -0.03em; text-wrap: balance; max-inline-size: 24ch; }
.demo-wrap h3 { font-size: var(--sf-step-1, 1.25rem); line-height: 1.15; }
.demo-wrap p { max-inline-size: 55ch; line-height: 1.5; }
.demo-wrap :is(button, a) { margin: 0; }
.demo-wrap button { cursor: pointer; }
.demo-wrap .sf-button:is([aria-pressed='true'], [aria-expanded='true'], [aria-selected='true']):hover { background: var(--sf-colour-surface-alt, ButtonFace); color: var(--sf-colour-foreground, ButtonText); }
.demo-wrap :is(button, a, input, summary):focus-visible { outline: 0.18rem solid var(--sf-colour-primary, Highlight); outline-offset: 0.2rem; }
.demo-wrap [hidden] { display: none !important; }
.demo-content { display: grid; gap: var(--sf-space-m, 1.25rem); padding: var(--sf-space-l, 2rem); background: var(--sf-colour-surface, Canvas); border: 1px solid var(--sf-colour-border, GrayText); border-radius: var(--sf-radius-lg, 0.8rem); }
.demo-list { display: grid; gap: var(--sf-space-s, 0.75rem); padding-inline-start: 1.5rem; margin: 0; }
.demo-list > li { padding: var(--sf-space-m, 1.25rem); background: var(--sf-colour-primary-soft, ButtonFace); border-radius: var(--sf-radius-md, 0.6rem); }
.demo-row { display: flex; flex-wrap: wrap; gap: var(--sf-space-s, 0.75rem); align-items: center; }
.demo-frame { position: relative; overflow: clip; aspect-ratio: 3 / 2; inline-size: 100%; border-radius: var(--sf-radius-md, 0.6rem); }
.demo-frame img, .demo-media-image { inline-size: 100%; block-size: 100%; object-fit: cover; display: block; background: var(--sf-colour-surface-inset, Canvas); }
.demo-frame--large { block-size: min(65vb, 32rem); aspect-ratio: auto; }
.demo-caption { padding-block-start: var(--sf-space-s, 0.75rem); color: var(--sf-colour-muted, GrayText); font-size: var(--sf-step--1, 0.875rem); }
.demo-shape { inline-size: min(70%, 15rem); aspect-ratio: 1; background: var(--sf-colour-accent, Highlight); border-radius: 50%; }
.demo-highlight-phrase { position: relative; display: inline-block; }
.demo-highlight-phrase > [data-motion-text-highlight-mark] { position: absolute; inset: 0.15em -0.05em 0; background: var(--sf-colour-accent-soft, Mark); z-index: 0; }
.demo-highlight-phrase > span:last-child { position: relative; z-index: 1; }
.demo-parallax-scene { position: relative; overflow: clip; min-block-size: 100vb; display: grid; place-items: center; }
.demo-parallax-scene .demo-media-image { position: absolute; inset: -10% 0; block-size: 120%; }
.demo-parallax-scene > .demo-content { position: relative; inline-size: min(80%, 30rem); }
.demo-drift-scene { min-block-size: 70vb; position: relative; overflow: clip; display: grid; align-content: center; }
.demo-drift-scene [data-motion-drift-layer] { position: absolute; inline-size: 70%; aspect-ratio: 1; inset: -10% auto auto 50%; background: var(--sf-colour-accent, Highlight); border-radius: 50%; pointer-events: none; }
.demo-drift-scene .demo-content { position: relative; background: transparent; }
.demo-reading { min-block-size: auto; position: relative; }
.demo-reading-pin { position: static; inset-block-start: var(--sf-space-m, 1.25rem); display: grid; gap: var(--sf-space-m, 1.25rem); }
[data-demo-mounted] .demo-reading { min-block-size: 170vb; }
[data-demo-mounted] .demo-reading-pin { position: sticky; }
.demo-meter-track { overflow: clip; inline-size: 100%; block-size: 0.75rem; background: var(--sf-colour-primary-soft, ButtonFace); border-radius: 1rem; }
.demo-meter-track [data-motion-scroll-progress-meter] { inline-size: 100%; block-size: 100%; background: var(--sf-colour-primary, Highlight); }
.demo-depth { display: grid; gap: var(--sf-space-m, 1.25rem); }
.demo-depth article { padding: var(--sf-space-l, 2rem); background: var(--sf-colour-surface, Canvas); border: 1px solid var(--sf-colour-border, GrayText); border-radius: var(--sf-radius-md, 0.6rem); }
.demo-wrap--scene, .demo-wrap--horizontal { inline-size: 100%; max-inline-size: none; }
.demo-scene { min-block-size: auto; position: relative; }
.demo-pin, .demo-sticky { block-size: auto; inline-size: 100%; padding: var(--sf-space-l, 2rem); display: grid; align-content: center; gap: var(--sf-space-m, 1.25rem); overflow: clip; }
.demo-sticky { position: static; inset-block-start: 0; }
[data-demo-mounted] .demo-pin, [data-demo-mounted] .demo-sticky { block-size: 100vb; }
[data-demo-mounted] .demo-sticky { position: sticky; }
.demo-sequence { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--sf-space-m, 1.25rem); }
.demo-sequence > * { grid-area: auto; }
[data-demo-mounted] .demo-sequence { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); align-content: stretch; }
[data-demo-mounted] .demo-sequence > * { transition: opacity 300ms ease, visibility 300ms; }
[data-demo-mounted] .demo-sequence > .demo-row { grid-column: 1 / -1; grid-row: 1; }
[data-demo-mounted] .demo-sequence > .demo-sequence-copy { grid-column: 1; grid-row: 2; align-self: center; }
[data-demo-mounted] .demo-sequence > .demo-sequence-media { grid-column: 2; grid-row: 2; align-self: center; }
[data-demo-mounted] .demo-sequence :is([data-motion-step-panel], [data-motion-pinned-chapter], [data-motion-pinned-visual], [data-motion-product-step], [data-motion-product-media]):not([data-active]) { opacity: 0; visibility: hidden; pointer-events: none; }
.demo-sequence [data-active] { opacity: 1; visibility: visible; }
.demo-sequence [aria-current='true'] { color: var(--sf-colour-primary, Highlight); }
.demo-statement { overflow: clip; }
.demo-statement h2 { position: relative; }
.demo-statement [data-motion-statement-hero-accent] { display: none; position: absolute; inset: 0 auto auto 0; transform-origin: left center; }
[data-demo-mounted] .demo-statement [data-motion-statement-hero-accent] { display: inline; }
.demo-founder { position: static; block-size: auto; display: grid; overflow: visible; }
[data-demo-mounted] .demo-founder { position: sticky; inset-block-start: 0; block-size: 100vb; overflow: clip; }
.demo-founder > * { grid-area: auto; }
[data-demo-mounted] .demo-founder > * { grid-area: 1 / 1; }
.demo-founder :is([data-motion-founder-statement-bg], [data-motion-founder-metrics-bg]) { inline-size: 100%; block-size: 100%; }
.demo-founder :is([data-motion-founder-statement-bg], [data-motion-founder-metrics-bg]) { display: none; }
[data-demo-mounted] .demo-founder :is([data-motion-founder-statement-bg], [data-motion-founder-metrics-bg]) { display: block; }
.demo-founder [data-motion-founder-statement-bg] { background: var(--sf-colour-primary-soft, ButtonFace); position: relative; z-index: 1; }
.demo-founder [data-motion-founder-metrics-bg] { background: var(--sf-colour-accent-soft, Mark); }
.demo-founder :is([data-motion-founder-content], [data-motion-founder-metrics]) { padding: var(--sf-space-l, 2rem); align-self: center; position: relative; z-index: 2; display: grid; gap: var(--sf-space-m, 1.25rem); }
.demo-founder [data-motion-founder-stat] { font-size: clamp(4rem, 18vi, 6rem); }
.demo-exit-scene { min-block-size: auto; }
[data-demo-mounted] .demo-exit-scene { min-block-size: 240vb; margin-block-end: 100vb; }
.demo-exit-scene [data-motion-scroll-exit] { position: static; inset-block-start: 15vb; min-block-size: 70vb; align-content: center; }
[data-demo-mounted] .demo-exit-scene [data-motion-scroll-exit] { position: sticky; }
.demo-horizontal { inline-size: 100%; overflow: visible; min-block-size: auto; }
[data-demo-mounted] .demo-horizontal { overflow: clip; min-block-size: 100vb; }
.demo-horizontal [data-motion-horizontal-label] { color: var(--sf-colour-muted, GrayText); }
.demo-horizontal [data-motion-horizontal-label][data-active] { color: var(--sf-colour-primary, Highlight); text-decoration: underline; text-underline-offset: 0.25rem; }
.demo-horizontal > .demo-row { padding: var(--sf-space-l, 2rem); }
.demo-horizontal [data-motion-horizontal-track] { display: flex; flex-wrap: wrap; gap: var(--sf-space-m, 1.25rem); inline-size: 100%; }
[data-demo-mounted] .demo-horizontal [data-motion-horizontal-track] { display: grid; grid-auto-flow: column; grid-auto-columns: 100%; gap: 0; inline-size: 100%; }
.demo-horizontal [data-motion-horizontal-card] { flex: 1 1 100%; min-block-size: 55vb; padding: var(--sf-space-l, 2rem); }
[data-demo-mounted] .demo-horizontal [data-motion-horizontal-card] { inline-size: 100%; min-inline-size: 0; }
.demo-horizontal [data-motion-horizontal-card] h2 { font-size: clamp(1.8rem, 4vi, 3rem); }
.demo-horizontal .demo-frame { block-size: 28vb; }
.demo-reel { overflow: visible; }
[data-demo-mounted] .demo-reel { overflow: clip; }
.demo-reel [data-motion-horizontal-track] { display: flex; flex-wrap: wrap; gap: var(--sf-space-m, 1.25rem); inline-size: 100%; }
[data-demo-mounted] .demo-reel [data-motion-horizontal-track] { flex-wrap: nowrap; inline-size: max-content; }
.demo-logo { display: grid; place-items: center; min-inline-size: 12rem; min-block-size: 6rem; padding: var(--sf-space-m, 1.25rem); font-size: 1.5rem; font-weight: 700; border: 1px solid var(--sf-colour-border, GrayText); border-radius: var(--sf-radius-md, 0.6rem); background: var(--sf-colour-surface, Canvas); }
.demo-comparison { display: grid; gap: var(--sf-space-m, 1.25rem); }
[data-demo-mounted] [data-motion-comparison] .demo-comparison { position: relative; display: block; overflow: clip; block-size: min(52vb, 28rem); aspect-ratio: auto; }
.demo-comparison > div { position: relative; aspect-ratio: 3 / 2; }
[data-demo-mounted] [data-motion-comparison] .demo-comparison > div { position: absolute; inset: 0; }
.demo-comparison img { block-size: 100%; inline-size: 100%; object-fit: cover; }
.demo-comparison b { position: absolute; inset: var(--sf-space-s, 0.75rem) auto auto var(--sf-space-s, 0.75rem); padding: 0.5rem; background: var(--sf-colour-surface, Canvas); color: var(--sf-colour-foreground, CanvasText); }
.demo-range { inline-size: 100%; accent-color: var(--sf-colour-primary, Highlight); }
.demo-curtain { position: relative; overflow: clip; }
.demo-curtain :is([data-motion-curtain-start], [data-motion-curtain-end]) { display: none; position: absolute; inset-block: 0; inline-size: 50%; background: var(--sf-colour-primary, Highlight); z-index: 1; }
[data-demo-mounted] [data-motion-media-curtain] .demo-curtain :is([data-motion-curtain-start], [data-motion-curtain-end]) { display: block; }
[data-demo-reduced="true"] [data-motion-media-curtain] .demo-curtain :is([data-motion-curtain-start], [data-motion-curtain-end]) { display: none; }
.demo-curtain [data-motion-curtain-start] { inset-inline-start: 0; }
.demo-curtain [data-motion-curtain-end] { inset-inline-end: 0; background: var(--sf-colour-accent, Mark); }
.demo-expand { min-block-size: auto; }
[data-demo-mounted] .demo-scene, [data-demo-mounted] .demo-expand { min-block-size: 300vb; }
.demo-expand .demo-sticky { padding: 0; display: grid; gap: var(--sf-space-m, 1.25rem); }
[data-demo-mounted] .demo-expand .demo-sticky { grid-template: 100% / 100%; }
.demo-expand .demo-sticky > * { grid-area: auto; }
[data-demo-mounted] .demo-expand .demo-sticky > * { grid-area: 1 / 1; }
.demo-expand [data-motion-media-expand-frame] { block-size: 18rem; inline-size: 100%; overflow: clip; }
[data-demo-mounted] .demo-expand [data-motion-media-expand-frame] { block-size: 100%; }
.demo-expand img { block-size: 100%; inline-size: 100%; object-fit: cover; }
.demo-expand [data-motion-media-expand-prompt] { align-self: start; justify-self: center; margin-block-start: 8vb; position: relative; z-index: 3; }
.demo-expand [data-motion-media-expand-label] { display: none; }
[data-demo-mounted] .demo-expand [data-motion-media-expand-label] { display: block; align-self: center; inline-size: max-content; position: absolute; z-index: 3; }
.demo-expand figcaption { align-self: end; justify-self: center; margin-block-end: 8vb; background: var(--sf-colour-surface, Canvas); color: var(--sf-colour-foreground, CanvasText); padding: 0.75rem; position: relative; z-index: 3; }
.demo-video-frame { position: relative; block-size: min(55vb, 32rem); overflow: clip; }
.demo-video-frame :is(img, video) { inline-size: 100%; block-size: 100%; object-fit: contain; }
.demo-video-frame img { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.demo-hover-media { display: grid; }
.demo-hover-media > figure { grid-area: auto; }
[data-demo-mounted] [data-motion-hover-group] .demo-hover-media > figure { grid-area: 1 / 1; }
.demo-panels { display: flex; gap: var(--sf-space-s, 0.75rem); min-block-size: 20rem; }
.demo-panels > article { flex: 1; min-inline-size: 0; display: grid; align-content: end; overflow: clip; padding: var(--sf-space-m, 1.25rem); background: var(--sf-colour-primary-soft, ButtonFace); border-radius: var(--sf-radius-md, 0.6rem); }
.demo-panels [data-active] { flex: 3; background: var(--sf-colour-accent-soft, Mark); }
.demo-panels h2 { font-size: clamp(1.25rem, 3vi, 2.5rem); overflow-wrap: anywhere; }
.demo-action-field { padding: 5rem 2rem; display: grid; place-items: center; background: var(--sf-colour-primary-soft, ButtonFace); border-radius: var(--sf-radius-lg, 0.8rem); }
.demo-spotlight-field { min-block-size: 24rem; position: relative; overflow: clip; display: grid; place-items: center; background: var(--sf-colour-surface, Canvas); }
.demo-spotlight-field [data-motion-spotlight] { position: absolute; inset: 0 auto auto 0; inline-size: 10rem; block-size: 10rem; border-radius: 50%; background: var(--sf-colour-primary-soft, Highlight); translate: -50% -50%; pointer-events: none; }
.demo-spotlight-field h2 { position: relative; }
.demo-menu-panel { display: grid; gap: var(--sf-space-m, 1.25rem); padding: var(--sf-space-l, 2rem); background: var(--sf-colour-primary-soft, ButtonFace); }
.demo-dialog { inline-size: min(90vi, 35rem); max-block-size: 80vb; overflow: auto; padding: var(--sf-space-l, 2rem); color: var(--sf-colour-foreground, CanvasText); background: var(--sf-colour-surface, Canvas); border: 1px solid var(--sf-colour-border, GrayText); border-radius: var(--sf-radius-lg, 0.8rem); }
.demo-dialog::backdrop { background: var(--sf-colour-backdrop, rgb(0 0 0 / 0.45)); }
.demo-nav { position: relative; display: flex; inline-size: min(100%, 18rem); padding-block-end: 1rem; }
.demo-nav a { display: block; flex: 1 1 0; min-inline-size: 0; text-align: center; position: relative; padding: 0.75rem 0.25rem; }
.demo-nav [data-motion-nav-active-indicator] { position: absolute; inset-block-end: 0; inset-inline-start: 0; inline-size: calc(100% / 3); block-size: 0.25rem; background: var(--sf-colour-primary, Highlight); }
.demo-nav [data-motion-flip-nav-indicator] { position: absolute; inset: auto 0 -0.5rem; block-size: 0.25rem; background: var(--sf-colour-primary, Highlight); }
.demo-loop { overflow: visible; container-type: inline-size; }
[data-demo-mounted] .demo-loop { overflow: clip; }
.demo-loop-track { display: flex; flex-wrap: wrap; inline-size: 100%; }
[data-demo-mounted] .demo-loop .demo-loop-track { flex-wrap: nowrap; inline-size: max-content; }
.demo-loop-set[aria-hidden="true"] { display: none; }
[data-demo-mounted] .demo-loop .demo-loop-set[aria-hidden="true"] { display: flex; }
[data-demo-mounted] .demo-loop-set { min-inline-size: 100cqi; flex-wrap: nowrap; }
.demo-loop-set { display: flex; flex-wrap: wrap; gap: var(--sf-space-m, 1.25rem); padding-inline-end: var(--sf-space-m, 1.25rem); }
.demo-counter { display: grid; gap: var(--sf-space-s, 0.75rem); }
.demo-counter [data-motion-counter-value] { font-size: 6rem; font-variant-numeric: tabular-nums; line-height: 1; }
.demo-svg { inline-size: min(100%, 28rem); block-size: auto; color: var(--sf-colour-primary, Highlight); }
.demo-svg [data-motion-svg-morph-source], .demo-svg [data-motion-svg-orbit-subject] { fill: var(--sf-colour-accent, Highlight); }
.demo-float-layout { display: grid; place-items: center; gap: 3rem; }
.demo-filter-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--sf-space-s, 0.75rem); }
.demo-filter-grid article { min-inline-size: 0; padding: var(--sf-space-m, 1.25rem); background: var(--sf-colour-primary-soft, ButtonFace); border-radius: var(--sf-radius-md, 0.6rem); }
.demo-layout-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--sf-space-m, 1.25rem); }
.demo-layout-grid article { min-block-size: 9rem; display: grid; align-content: start; gap: var(--sf-space-m, 1.25rem); padding: var(--sf-space-m, 1.25rem); background: var(--sf-colour-primary-soft, ButtonFace); border-radius: var(--sf-radius-md, 0.6rem); }
.demo-layout-grid article[data-expanded] { grid-column: span 2; min-block-size: 18rem; background: var(--sf-colour-accent-soft, Mark); }
[data-demo-mounted] .demo-layout-grid article p { display: none; }
[data-demo-mounted] .demo-layout-grid article[data-expanded] p { display: block; }
.demo-route-pages { display: grid; min-block-size: 25rem; }
.demo-route-pages article { grid-area: auto; }
[data-demo-mounted] [data-motion-route-fade] .demo-route-pages article { grid-area: 1 / 1; }
.demo-shared-layout { display: grid; grid-template-columns: 35% 1fr; gap: var(--sf-space-m, 1.25rem); align-items: start; }
.demo-shared-layout [data-motion-shared-media] { inline-size: 100%; }
.demo-shared-layout [data-demo-shared-expanded] { min-block-size: 18rem; }
.demo-shared-layout[data-demo-detail] { grid-template-columns: 1fr; }
.demo-shared-layout[data-demo-detail] [data-demo-shared-compact] { display: none; }
.demo-restore-toolbar { position: sticky; inset-block-start: 0; background: var(--sf-colour-surface, Canvas); z-index: 2; padding: var(--sf-space-s, 0.75rem); }
.demo-restore-toolbar [data-demo-scroll-status] { min-block-size: 3em; }
.demo-restore-reading { display: grid; gap: 55vb; min-block-size: 240vb; padding: var(--sf-space-l, 2rem); }
.demo-brand { inline-size: 12rem; block-size: 12rem; fill: var(--sf-colour-primary, Highlight); }
.demo-static-note { color: var(--sf-colour-muted, GrayText); font-size: var(--sf-step--1, 0.875rem); }
@media (max-width: 40rem) {
  .demo-pin, .demo-sticky { padding: var(--sf-space-m, 1.25rem); }
  .demo-sequence { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr) minmax(0, 1fr); }
  [data-demo-mounted] .demo-sequence > .demo-sequence-copy { grid-column: 1; grid-row: 2; }
  [data-demo-mounted] .demo-sequence > .demo-sequence-media { grid-column: 1; grid-row: 3; }
  .demo-sequence .demo-frame { max-block-size: 32vb; }
  .demo-panels { min-block-size: 16rem; }
  .demo-filter-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .demo-layout-grid { grid-template-columns: minmax(0, 1fr); }
  .demo-layout-grid article[data-expanded] { grid-column: auto; }
  .demo-shared-layout { grid-template-columns: 45% 1fr; }
  .demo-expand .demo-sticky { padding: 0; }
}
[data-demo-reduced='true'] .demo-exit-scene { margin-block-end: 0; }
[data-demo-reduced='true'] .demo-scene, [data-demo-reduced='true'] .demo-expand, [data-demo-reduced='true'] .demo-exit-scene, [data-demo-reduced='true'] .demo-reading { min-block-size: auto; }
[data-demo-reduced='true'] .demo-pin, [data-demo-reduced='true'] .demo-sticky, [data-demo-reduced='true'] .demo-founder { position: static; block-size: auto; overflow: visible; }
[data-demo-reduced='true'] .demo-sequence { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto; }
[data-demo-reduced='true'] .demo-sequence :is([data-motion-step-panel], [data-motion-pinned-chapter], [data-motion-pinned-visual], [data-motion-product-step], [data-motion-product-media]) { opacity: 1 !important; visibility: visible !important; transition: none; pointer-events: auto; }
[data-demo-reduced='true'] .demo-sequence > * { transition: none; grid-area: auto !important; opacity: 1 !important; visibility: visible !important; pointer-events: auto; }
[data-demo-reduced='true'] .demo-founder { display: grid; gap: var(--sf-space-m, 1.25rem); }
[data-demo-reduced='true'] .demo-founder > * { grid-area: auto; }
[data-demo-reduced='true'] .demo-founder :is([data-motion-founder-statement-bg], [data-motion-founder-metrics-bg]), [data-demo-reduced='true'] [data-motion-statement-hero-accent] { display: none; }
[data-demo-reduced='true'] .demo-expand .demo-sticky { display: grid; gap: 1rem; }
[data-demo-reduced='true'] .demo-expand .demo-sticky > * { grid-area: auto !important; position: static; margin: 0; }
[data-demo-reduced='true'] .demo-expand [data-motion-media-expand-frame] { block-size: 18rem; }
[data-demo-reduced='true'] .demo-expand [data-motion-media-expand-label] { display: none !important; }
[data-demo-reduced='true'] .demo-horizontal { min-block-size: auto; overflow: visible; }
[data-demo-reduced='true'] .demo-horizontal [data-motion-horizontal-track], [data-demo-reduced='true'] .demo-reel [data-motion-horizontal-track], [data-demo-reduced='true'] .demo-loop-track { inline-size: 100% !important; display: flex; flex-wrap: wrap !important; }
[data-demo-reduced='true'] .demo-horizontal [data-motion-horizontal-card] { flex: 1 1 100% !important; min-block-size: auto; }
[data-demo-reduced='true'] .demo-loop-set { min-inline-size: 0; flex-wrap: wrap; }
[data-demo-reduced='true'] .demo-loop-set[aria-hidden='true'] { display: none !important; }
[data-demo-reduced='true'] .demo-panels > article { transition: none; }
@media (prefers-reduced-motion: reduce) {
  .demo-panels > article { transition: none; }
}
@media (pointer: coarse) {
  .demo-spotlight-field [data-motion-spotlight] { inset: 50% auto auto 50%; }
}
`
