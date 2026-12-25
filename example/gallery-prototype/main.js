import '../../src/synced-flow.css'
import '../../src/styles.css'
import '../../.generated/gallery-prototype-palettes.css'
import './prototype.css'
import { createBuiltinMotionRegistry, createMotionInspector, filterMotionCatalog } from '../../src/index.js'
import { demoFor, demoPresentationSource } from './demo-fixtures.js'

const registry = createBuiltinMotionRegistry()
const inspector = createMotionInspector({ registry })
const recipes = inspector.catalog.recipes
const families = [...new Set(recipes.map((recipe) => recipe.family))]
const optionalPluginDependencies = new Set(['SplitText', 'Flip', 'DrawSVGPlugin', 'MorphSVGPlugin', 'MotionPathPlugin'])
const titleCase = (value) => value.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join(' ')
const escapeHtml = (value) => String(value ?? '').replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character])
const elements = {
  atlas: document.querySelector('#atlas-view'), detail: document.querySelector('#detail-view'), grid: document.querySelector('#recipe-grid'),
  empty: document.querySelector('#recipe-empty'), count: document.querySelector('#recipe-count'), search: document.querySelector('#recipe-search'),
  chips: document.querySelector('#family-chips'), palette: document.querySelector('#palette-select'),
}
let replay = 0
let activeFamily = ''
let returnState

function query() { return new URLSearchParams(location.search) }
function setUrl(changes, { push = false } = {}) {
  const url = new URL(location.href)
  Object.entries(changes).forEach(([name, value]) => value ? url.searchParams.set(name, value) : url.searchParams.delete(name))
  history[push ? 'pushState' : 'replaceState']({}, '', url)
}

function iconSvg(type) {
  const paths = {
    up: '<path d="M12 20V5M6 11l6-6 6 6"/>',
    forward: '<path d="M4 12h16M14 6l6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    swap: '<path d="M4 8h14M14 4l4 4-4 4M20 16H6m4-4-4 4 4 4"/>',
  }
  return `<svg class="story-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${paths[type]}</svg>`
}

function storyboardMarkup(recipe) {
  const label = escapeHtml(recipe.title)
  if (recipe.id === 'reveal-rise') return `<span class="story-rise"><i></i><b>${label}</b>${iconSvg('up')}</span>`
  if (recipe.id === 'reveal-stagger-cascade') return `<span class="story-cascade"><i></i><i></i><i></i><i></i></span>`
  if (recipe.id === 'reveal-directional') return `<span class="story-direction"><i>${label}</i>${iconSvg('forward')}</span>`
  if (recipe.id === 'reveal-scale-in') return `<span class="story-scale"><i><i><i></i></i></i></span>`
  if (recipe.id === 'reveal-clip-wipe') return `<span class="story-wipe"><i>${label}</i><b></b></span>`
  if (recipe.family === 'split-text-typography') {
    if (recipe.id.includes('lines')) return `<span class="story-type story-type--lines"><b>Responsive</b><b>lines rise</b><em>01 · 02</em></span>`
    if (recipe.id.includes('words')) return `<span class="story-type story-type--words"><b>Each</b><i>word</i><em>arrives</em></span>`
    if (recipe.id.includes('chars')) return `<span class="story-type story-type--chars"><b>M</b><i>O</i><em>TION</em></span>`
    if (recipe.id.includes('typewriter')) return `<span class="story-type story-type--type"><b>TYPE</b><i>_</i></span>`
    return `<span class="story-type story-type--highlight"><b>Text <i>highlight</i></b></span>`
  }
  if (recipe.family === 'scroll-parallax') return recipe.id.includes('progress')
    ? `<span class="story-progress"><i></i><b>64%</b></span>`
    : recipe.id.includes('stack') ? `<span class="story-stack"><i></i><i></i><i></i></span>`
      : `<span class="story-track" data-concept="${recipe.id}"><i></i><i></i><i></i><b>${label}</b></span>`
  if (recipe.family === 'pinned-storytelling') return `<span class="story-pin" data-concept="${recipe.id}"><b>01</b><i>${label}</i><i>02 · next state</i></span>`
  if (recipe.family === 'horizontal-galleries') return recipe.id.includes('comparison')
    ? `<span class="story-compare"><i>Before</i><b></b><i>After</i></span>`
    : `<span class="story-rail" data-concept="${recipe.id}"><i>01</i>${iconSvg('forward')}<i>02</i><i>03</i></span>`
  if (recipe.family === 'media-mask-clip') return recipe.id.includes('curtain')
    ? `<span class="story-curtain"><i></i><b>${label}</b><i></i></span>`
    : recipe.id.includes('video') ? `<span class="story-media"><i></i><b>PLAY</b><em></em></span>`
      : `<span class="story-media" data-concept="${recipe.id}"><i></i><b>${label}</b><em></em></span>`
  if (recipe.family === 'hover-focus-pointer') return recipe.id.includes('expand')
    ? `<span class="story-expand"><i></i><i></i><i></i></span>`
    : `<span class="story-pointer" data-concept="${recipe.id}"><i></i><b>${label}</b>${iconSvg('plus')}</span>`
  if (recipe.family === 'navigation-overlay') return recipe.id.includes('accordion')
    ? `<span class="story-accordion"><i>Motion</i><b></b><i>Contract</i></span>`
    : `<span class="story-nav" data-concept="${recipe.id}"><i>Menu</i><i>${label}</i><i>Close</i></span>`
  if (recipe.family === 'loops-progress-ambient') return recipe.id.includes('ring')
    ? `<span class="story-ring"><i></i><b>72</b></span>`
    : recipe.id.includes('counter') ? `<span class="story-counter"><b>${recipes.length}</b><i>recipes</i></span>`
      : `<span class="story-loop" data-concept="${recipe.id}"><i></i><i></i><i></i><b>${label}</b></span>`
  if (recipe.family === 'flip-layout') return recipe.id.includes('reorder')
    ? `<span class="story-reorder"><i>1</i><i>3</i><i>2</i>${iconSvg('swap')}</span>`
    : `<span class="story-flip" data-concept="${recipe.id}"><i>A</i>${iconSvg('swap')}<i>B</i><b>${label}</b></span>`
  if (recipe.family === 'svg-path-morph') return `<svg class="story-svg" viewBox="0 0 240 160"><path d="${recipe.id.includes('orbit') ? 'M20 80 C70 5 170 5 220 80 C170 155 70 155 20 80Z' : recipe.id.includes('signature') ? 'M15 110 C55 10 70 145 115 70 S175 120 225 35' : 'M20 120 C70 20 160 150 220 35'}" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="${recipe.id.includes('orbit') ? 20 : 185}" cy="${recipe.id.includes('orbit') ? 80 : 62}" r="12" fill="currentColor"/></svg>`
  return `<span class="story-route" data-concept="${recipe.id}"><i>PAGE A</i>${iconSvg('forward')}<i>${label}</i></span>`
}

function posterMarkup(recipe, index) {
  const familyIndex = families.indexOf(recipe.family)
  return `<div class="prototype-poster" data-family-index="${familyIndex}" data-story="${escapeHtml(recipe.id)}" aria-hidden="true">
    ${storyboardMarkup(recipe)}
  </div>`
}

function cardMarkup(recipe, index) {
  const url = new URL(location.href)
  url.searchParams.set('recipe', recipe.id)
  return `<a class="prototype-card" href="${escapeHtml(`${url.pathname}${url.search}`)}" data-open-recipe="${escapeHtml(recipe.id)}">
    ${posterMarkup(recipe, index)}
    <span class="prototype-card__body">
      <span class="prototype-card__meta"><span>${escapeHtml(titleCase(recipe.family))}</span><span>${escapeHtml(recipe.performance.class)}</span></span>
      <h2>${escapeHtml(recipe.title)}</h2><p>${escapeHtml(recipe.intent)}</p>
      <span class="prototype-card__open">Open live preview</span>
    </span>
  </a>`
}

function renderChips() {
  elements.chips.innerHTML = [{ id: '', label: 'All ' + recipes.length }, ...families.map((id) => ({ id, label: titleCase(id) }))]
    .map(({ id, label }) => `<button class="prototype-chip" type="button" data-family="${escapeHtml(id)}" aria-pressed="${String(activeFamily === id)}">${escapeHtml(label)}</button>`).join('')
}

function renderGrid() {
  const filtered = filterMotionCatalog(recipes, { query: elements.search.value, family: activeFamily })
  elements.grid.innerHTML = filtered.map((recipe) => cardMarkup(recipe, recipes.indexOf(recipe))).join('')
  elements.count.textContent = `${filtered.length} of ${recipes.length} motions · ${families.length} families. Illustrations open live previews.`
  elements.empty.hidden = filtered.length > 0
  setUrl({ q: elements.search.value, family: activeFamily })
}

function parameterControl(name, parameter, value) {
  const label = escapeHtml(titleCase(name))
  if (parameter.type === 'boolean') return `<label class="sf-check"><input name="${escapeHtml(name)}" type="checkbox" ${value ? 'checked' : ''}><span>${label}</span></label>`
  if (parameter.type === 'enum') return `<label class="sf-field"><span class="sf-label">${label}</span><select class="sf-select" name="${escapeHtml(name)}">${parameter.values.map((entry) => `<option ${entry === value ? 'selected' : ''}>${escapeHtml(entry)}</option>`).join('')}</select></label>`
  const type = parameter.type === 'number' ? 'number' : 'text'
  const bounds = parameter.type === 'number' ? `min="${parameter.min}" max="${parameter.max}" step="any"` : ''
  return `<label class="sf-field"><span class="sf-label">${label}</span><input class="sf-input" name="${escapeHtml(name)}" type="${type}" value="${escapeHtml(value)}" ${bounds}></label>`
}

function previewUrl(snapshot, standalone = false) {
  const url = new URL('./preview.html', location.href)
  url.searchParams.set('recipe', snapshot.recipe.id)
  url.searchParams.set('fixture', snapshot.fixture.id)
  url.searchParams.set('parameters', JSON.stringify(snapshot.parameters))
  url.searchParams.set('palette', elements.palette.value)
  url.searchParams.set('replay', String(replay))
  if (document.querySelector('#simulate-reduced')?.checked) url.searchParams.set('reduced', '1')
  return standalone ? url.href : `${url.pathname}${url.search}`
}

function guidanceFor(recipe) { return ['Try the example', demoFor(recipe).instructions] }

function integrationCode(snapshot) {
  const { recipe, parameters } = snapshot
  const demo = demoFor(recipe)
  const entrypoint = recipe.dependencies.some((dependency) => optionalPluginDependencies.has(dependency))
    ? '@syncedco/motion/full'
    : '@syncedco/motion'
  const parameterOverrides = Object.keys(recipe.parameters).length
    ? `({\n  parameterOverrides: ${JSON.stringify({ [recipe.id]: parameters }, null, 2).replaceAll('\n', '\n  ')}\n})`
    : '()'
  return `import { createSyncedMotion } from '${entrypoint}'\nimport '@syncedco/motion/styles.css'\n// Optional design system used by these gallery examples.\nimport '@syncedco/flow/styles.css'\n\n${demoPresentationSource()}\n${demo.controllerSource}\nlet motion\ntry {\n  motion = createSyncedMotion${parameterOverrides}\n} catch (error) {\n  cleanupDemoControls()\n  cleanupDemoPresentation()\n  throw error\n}\n\nfunction disposeDemo() {\n  cleanupDemoControls()\n  motion.destroy()\n  cleanupDemoPresentation()\n}\n// Call disposeDemo() when this page or route is disposed.`
}

function updateIntegrationCode() {
  const target = document.querySelector('#prototype-integration-code')
  if (target) target.textContent = integrationCode(inspector.snapshot())
}

function updateFrame() {
  const snapshot = inspector.snapshot()
  const frame = document.querySelector('#prototype-preview')
  if (frame) frame.src = previewUrl(snapshot)
  const standalone = document.querySelector('#prototype-standalone')
  if (standalone) standalone.href = previewUrl(snapshot, true)
  const status = document.querySelector('#preview-status')
  if (status) status.textContent = 'Mounting preview…'
}

function renderDetail(snapshot, { focus = false } = {}) {
  const { recipe, parameters } = snapshot
  const [guidanceTitle, guidanceBody] = guidanceFor(recipe)
  const demo = demoFor(recipe)
  const systemReduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  elements.atlas.hidden = true
  elements.detail.hidden = false
  elements.detail.innerHTML = `<div class="prototype-detail__topbar">
    <a class="sf-link" href="${escapeHtml(location.pathname)}" data-close-detail>Back to all motions</a>
    <span class="sf-badge">${escapeHtml(titleCase(recipe.family))}</span>
  </div>
  <div class="prototype-detail__heading"><h1 id="detail-title" tabindex="-1">${escapeHtml(recipe.title)}</h1><p>Actual production recipe. ${escapeHtml(recipe.description)} ${escapeHtml(recipe.intent)}</p></div>
  <div class="prototype-stage-shell">
    <div class="prototype-stage-toolbar"><p id="preview-status" role="status" aria-live="polite">Mounting preview…</p><div class="prototype-actions"><button class="sf-button" type="button" data-detail-action="replay">Replay</button><a id="prototype-standalone" class="sf-button sf-button--outline" href="${escapeHtml(previewUrl(snapshot, true))}" target="_blank" rel="noopener">Open stage</a></div></div>
    <iframe id="prototype-preview" class="prototype-stage" title="Live preview: ${escapeHtml(recipe.title)}" src="${escapeHtml(previewUrl(snapshot))}"></iframe>
  </div>
  <div class="prototype-detail__below"><div class="prototype-guidance"><strong>${escapeHtml(guidanceTitle)}</strong>${escapeHtml(guidanceBody)}</div>
    <div class="prototype-disclosures">
      ${Object.keys(recipe.parameters).length ? `<details><summary>Parameters</summary><form id="prototype-parameters"><fieldset class="prototype-parameters"><legend class="sf-visually-hidden">Tune recipe parameters</legend>${Object.entries(recipe.parameters).map(([name, parameter]) => parameterControl(name, parameter, parameters[name])).join('')}</fieldset></form></details>` : ''}
      <details><summary>Integration code</summary><div class="prototype-actions"><button class="sf-button sf-button--outline" type="button" data-detail-action="copy-markup">Copy markup</button><button class="sf-button sf-button--outline" type="button" data-detail-action="copy-code">Copy integration</button><button class="sf-button sf-button--outline" type="button" data-detail-action="copy-css">Copy example CSS</button></div><p id="copy-status" class="prototype-copy-status" role="status" aria-live="polite">Select either block to inspect or copy it.</p><div class="prototype-code-grid"><section><h3>Markup</h3><pre><code id="prototype-markup-code" tabindex="0">${escapeHtml(demo.markup)}</code></pre></section><section><h3>Example CSS</h3><pre><code id="prototype-css-code" tabindex="0">${escapeHtml(demo.styles)}</code></pre></section><section><h3>JavaScript setup</h3><pre><code id="prototype-integration-code" tabindex="0">${escapeHtml(integrationCode(snapshot))}</code></pre></section></div><p class="demo-copy-note">These example styles use optional Synced Flow tokens and primitives. Install @syncedco/flow or supply equivalent design-system styles. ${demo.assets.length ? `Copy the local assets beside your page: ${demo.assets.map(asset => `<a href="./assets/${asset}" download>${asset}</a>`).join(" · ")}. ` : ""}Geometric media are original local studies; <a href="./assets/PROVENANCE.md">asset provenance</a>.</p></details>
      <details><summary>Accessibility and contract</summary><label class="sf-check"><input id="simulate-reduced" type="checkbox" ${systemReduced ? 'checked disabled' : ''}><span>${systemReduced ? 'System reduced motion is active' : 'Simulate reduced motion'}</span></label><dl class="prototype-definition"><dt>Triggers</dt><dd>${escapeHtml(recipe.triggers.map((trigger) => trigger.type).join(', '))}</dd><dt>Performance</dt><dd>${escapeHtml(recipe.performance.class)}</dd><dt>Reduced motion</dt><dd>${escapeHtml(recipe.reducedMotion.behavior)}</dd><dt>No JavaScript</dt><dd>${escapeHtml(recipe.noJs.behavior)}</dd><dt>Hooks</dt><dd><code>${escapeHtml(recipe.root.selector)}</code></dd></dl></details>
    </div>
  </div>`
  if (focus) document.querySelector('#detail-title')?.focus()
  scrollTo({ top: 0 })
}

function openRecipe(id, { push = true, focus = true } = {}) {
  try {
    setUrl({ recipe: id }, { push })
    renderDetail(inspector.select(id), { focus })
  } catch { setUrl({ recipe: '' }, { push: false }) }
}

function closeDetail({ push = true } = {}) {
  setUrl({ recipe: '' }, { push })
  elements.detail.hidden = true
  elements.detail.replaceChildren()
  elements.atlas.hidden = false
  requestAnimationFrame(() => {
    if (!returnState) return
    document.querySelector(`[data-open-recipe="${CSS.escape(returnState.id)}"]`)?.focus({ preventScroll: true })
    scrollTo({ top: returnState.scrollY, behavior: 'instant' })
    requestAnimationFrame(() => scrollTo({ top: returnState.scrollY, behavior: 'instant' }))
  })
}

function selectCode(target) {
  target.focus()
  const range = document.createRange()
  range.selectNodeContents(target)
  const selection = getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
}

async function copy(targetId, label) {
  const target = document.querySelector(targetId)
  const status = document.querySelector('#copy-status')
  if (!target) return
  try {
    await navigator.clipboard.writeText(target.textContent)
    if (status) status.textContent = `${label} copied to clipboard.`
  } catch {
    selectCode(target)
    if (status) status.textContent = `Clipboard access was blocked. ${label} is selected; press Command+C or Ctrl+C to copy it.`
  }
}

elements.palette.addEventListener('change', () => { document.documentElement.dataset.prototypePalette = elements.palette.value; setUrl({ palette: elements.palette.value }); if (!elements.detail.hidden) updateFrame() })
elements.search.addEventListener('input', renderGrid)
elements.chips.addEventListener('click', (event) => { const button = event.target.closest('[data-family]'); if (!button) return; activeFamily = button.dataset.family; renderChips(); renderGrid() })
elements.grid.addEventListener('click', (event) => { const link = event.target.closest('[data-open-recipe]'); if (!link) return; event.preventDefault(); returnState = { id: link.dataset.openRecipe, scrollY }; openRecipe(link.dataset.openRecipe) })
elements.detail.addEventListener('click', (event) => {
  if (event.target.closest('[data-close-detail]')) { event.preventDefault(); closeDetail(); return }
  const action = event.target.closest('[data-detail-action]')?.dataset.detailAction
  if (!action) return
  const snapshot = inspector.snapshot()
  if (action === 'replay') { replay += 1; updateFrame() }
  if (action === 'copy-markup') copy('#prototype-markup-code', 'Markup')
  if (action === 'copy-code') copy('#prototype-integration-code', 'Integration code')
  if (action === 'copy-css') copy('#prototype-css-code', 'Example CSS')
})
elements.detail.addEventListener('change', (event) => {
  if (event.target.id === 'simulate-reduced') { updateFrame(); return }
  if (!event.target.closest('#prototype-parameters')) return
  inspector.setParameter(event.target.name, event.target.type === 'checkbox' ? event.target.checked : event.target.value)
  updateIntegrationCode()
  updateFrame()
})
window.addEventListener('message', (event) => { if (event.origin === location.origin && event.data?.source === 'synced-motion-prototype-preview') { const status = document.querySelector('#preview-status'); if (status) status.textContent = event.data.message } })
window.addEventListener('popstate', () => { const id = query().get('recipe'); id ? openRecipe(id, { push: false, focus: false }) : closeDetail({ push: false }) })

const initial = query()
activeFamily = initial.get('family') ?? ''
elements.search.value = initial.get('q') ?? ''
elements.palette.value = ['paper', 'signal', 'night'].includes(initial.get('palette')) ? initial.get('palette') : 'paper'
document.documentElement.dataset.prototypePalette = elements.palette.value
renderChips(); renderGrid()
if (initial.get('recipe')) openRecipe(initial.get('recipe'), { push: false, focus: false })
