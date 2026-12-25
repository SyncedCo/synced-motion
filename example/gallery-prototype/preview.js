import '../../src/synced-flow.css'
import '../../src/styles.css'
import '../../.generated/gallery-prototype-palettes.css'
import './preview.css'
import { createBuiltinMotionRegistry, createMotionRuntime } from '../../src/index.js'
import { motionPlugins } from '../../src/plugins.js'
import { renderPreviewError } from '../gallery/preview-dom.js'
import { connectFeedbackExample } from '../../docs/examples/feedback.js'
import { demoFor, mountDemoPresentation } from './demo-fixtures.js'
import { mountDemoController } from './demo-controllers.js'
const query = new URLSearchParams(location.search)
const stage = document.querySelector('#prototype-preview-stage')
const registry = createBuiltinMotionRegistry()
let runtime
let disposeControls = () => {}
let disposePresentation = () => {}
let disposePreference = () => {}
function report(message) { parent.postMessage({ source: 'synced-motion-prototype-preview', message }, location.origin) }
function dispose() { disposeControls(); runtime?.destroy(); disposePresentation(); disposePreference() }
try {
  document.documentElement.dataset.prototypePalette = ['paper', 'signal', 'night'].includes(query.get('palette')) ? query.get('palette') : 'paper'
  const recipe = registry.get(query.get('recipe'))
  if (!recipe) throw new Error('Unknown recipe.')
  const demo = demoFor(recipe)
  const reducedQuery = query.get('reduced') === '1'
  const preference = matchMedia('(prefers-reduced-motion: reduce)')
  const sync = () => {
    const reduced = reducedQuery || preference.matches
    stage.dataset.demoReduced = String(reduced)
    stage.dataset.previewReduced = String(reduced)
    stage.dataset.layout = reduced ? 'static' : demo.layout
  }
  stage.dataset.recipe = recipe.id
  stage.innerHTML = `<style data-demo-styles>${demo.styles}</style><p class="prototype-context-note">${demo.instructions}</p>${demo.markup}`
  sync()
  preference.addEventListener('change', sync)
  disposePreference = () => preference.removeEventListener('change', sync)
  disposePresentation = mountDemoPresentation(stage)
  disposeControls = connectFeedbackExample(stage) ?? mountDemoController(recipe.id, stage)
  await document.fonts.ready
  await Promise.all([...stage.querySelectorAll('img')].map(image => image.decode()))
  runtime = createMotionRuntime({ root: document, recipes: [recipe], reducedMotion: reducedQuery ? 'reduce' : 'system', parameterOverrides: { [recipe.id]: JSON.parse(query.get('parameters') ?? '{}') }, dependencies: motionPlugins, strict: false })
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  runtime.refresh()
  const diagnostics = runtime.inspect()
  report(diagnostics.errors.length ? `Preview error: ${diagnostics.errors[0].message}` : diagnostics.skipped.length && !['magnetic-action','pointer-spotlight'].includes(recipe.id) ? `Preview skipped: ${diagnostics.skipped[0].reason}` : `${reducedQuery || preference.matches ? 'Reduced-motion' : 'Live'} preview ready.`)

} catch (error) { renderPreviewError(stage, error); report(`Preview error: ${error?.message ?? error}`) }
addEventListener('pagehide', dispose, { once: true })
if (import.meta.hot) import.meta.hot.dispose(dispose)
