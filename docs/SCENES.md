# Illustrated scenes and interface feedback

Install the package and its GSAP peer in your JavaScript project.

```sh
npm install @syncedco/motion gsap
npx synced-motion add disc-spin
```

Use the HTML printed by the CLI. The [recipe reference](RECIPE-REFERENCE.md) lists the selectors, dependencies and parameters. If you copied a Motion Studio example, save its three tabs as `index.html`, `scene.css` and `main.js` in a Vite project and use its setup code directly. Select After before copying to enable playback. Each recipe mounts on its own root. Use the full entry point for all plugins, or import individual recipes from `@syncedco/motion/recipes`. All ten accept a `speed` multiplier from 0.25 to 3.

```js
import { createMotionRuntime, createMotionRegistry } from '@syncedco/motion'
import { chartRedraw, drawerSlide } from '@syncedco/motion/recipes'
import { DrawSVGPlugin } from '@syncedco/motion/plugins'

const runtime = createMotionRuntime({
  registry: createMotionRegistry([chartRedraw, drawerSlide], { mode: 'runtime' }),
  dependencies: { DrawSVGPlugin },
  parameterOverrides: { 'drawer-slide': { speed: 1.2 } },
})
// Call runtime.destroy() when leaving the page.
```

## Play a scene

Scenes play on mount. Add `data-motion-manual` to the recipe root to wait for a user action. A child button with `data-motion-play` replays the scene. An external control can dispatch `new Event('motion:play')` on the recipe root. Dispatch `motion:stop` before replacing content. It restores the authored values and cancels the previous sequence.

- `path-launch` follows a path in the same SVG as the vehicle. Use DrawSVGPlugin and MotionPathPlugin. Put the trail and vehicle in an initially transparent group.
- `disc-spin` rotates a disc beneath its sliding cover. Position the disc and sleeve in CSS or SVG.
- `layered-sunrise` uses three numbered depth groups for the sun, hills and foreground. Set the initial `stop-color` and a second colour in `data-motion-light` on each gradient stop.
- `chart-redraw` needs DrawSVGPlugin. Keep the line and filled area separate. Use plain text metrics such as `1,240` or `3.5%` with an accessible label for the final value. Supply the new numbers and chart geometry between stop and play.
- `shutter-reveal` uses decorative strips with `transform:scaleY(0)` and a top transform origin. Set `data-motion-shutter-reveal="center"` to zoom through the middle, or leave it empty for a directional sweep. Keep the image and controls visible without JavaScript.

## Slide a native drawer

Position the dialog against the right edge with CSS. To slide from the left, align it left and use `data-motion-drawer-slide="left"`. The backdrop can use `var(--motion-shade, 1)` as an opacity multiplier. Mark individual rows with `data-motion-part` and images with `data-motion-photo`.

```js
const drawer = document.querySelector('dialog[data-motion-drawer-slide]')
const trigger = document.querySelector('[data-motion-demo]')
trigger.onclick = () => {
  const origin = trigger.getBoundingClientRect()
  drawer.showModal()
  drawer.dispatchEvent(new CustomEvent('motion:open', { detail: origin }))
}
drawer.querySelector('[data-motion-close]').onclick = () => {
  if (drawer.dispatchEvent(new Event('motion:close', { cancelable: true }))) drawer.close()
}
```

Escape and native dialog forms work directly. For a handoff, pass a callback as the detail of a cancelable `motion:close` CustomEvent and invoke it yourself if dispatch returns true. The callback runs once after closing, including when motion is switched off mid-exit. Keep a reachable native close control in your application.

## Respond to changes

Send these events to the corresponding recipe root. The application owns all data and accessible status updates.

| Recipe | When to dispatch |
| --- | --- |
| `amount-pulse` | After updating the total, send `motion:amount` with the zero-based quantity index as CustomEvent detail. Omit the index to animate only the total. |
| `success-burst` | Reveal the confirmation, then send `motion:success`. Absolutely position the decorative particles at the centre with opacity zero and hide them from assistive technology. |
| `focus-zoom` | Capture `getComputedStyle(image).transform` before switching a CSS class. Send that string as the detail of `motion:zoom` after the change. Use stylesheet transforms so the final view remains after cleanup. |
| `layout-reflow` | Send `motion:measure` before changing order or visibility and `motion:reflow` afterwards. Use Flip and keep grid nodes mounted. Set `data-motion-layout-reflow="rows"` for vertically ranked rows and update their stable `data-motion-key` values with their contents. |

With reduced motion the final content remains available, including immediate native dialog handling. Keep essential content readable in HTML and avoid making application state depend on an animation completing.
