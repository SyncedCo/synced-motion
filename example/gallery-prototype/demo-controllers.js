// Consumer-owned actions. The gallery copies the same closure-free functions it executes.
function reorderDemo(root) {
  const list = root.querySelector('[data-motion-flip-list]')
  const control = root.querySelector('[data-demo-reorder]')
  const original = [...list.childNodes]
  const reorder = () => list.dispatchEvent(new CustomEvent('motion:reorder', { detail: {
    mutate(container, items) { [...items].reverse().forEach(item => container.append(item)) },
  } }))
  control.addEventListener('click', reorder)
  return () => { control.removeEventListener('click', reorder); original.forEach(node => list.append(node)) }
}
function routeFadeDemo(root) {
  const scene = root.querySelector('[data-motion-route-fade]')
  const control = root.querySelector('[data-demo-route-next]')
  const pages = [...scene.querySelectorAll('[data-demo-page]')]
  const view = scene.ownerDocument.defaultView
  const preference = view.matchMedia('(prefers-reduced-motion: reduce)')
  const initialHidden = pages.map(page => page.hidden)
  const initialLabel = control.textContent
  const initialDisabled = control.disabled
  let current = 0
  let pending
  let presentationTimer
  pages.forEach((page, index) => { page.hidden = index !== current })
  const complete = () => {
    if (!pending) return
    pending.outgoing.hidden = true
    pending.incoming.hidden = false
    current = pending.next
    pending = undefined
    control.disabled = false
    control.textContent = current ? 'Return to first page' : 'Show next page'
  }
  const transition = () => {
    if (pending) return
    control.disabled = true
    pending = { outgoing: pages[current], incoming: pages[1 - current], next: 1 - current }
    pending.incoming.hidden = false
    scene.dispatchEvent(new CustomEvent('motion:route', { detail: { outgoing: pending.outgoing, incoming: pending.incoming, complete } }))
  }
  // A preference change cancels the runtime timeline; settle its consumer state too.
  const settlePreference = () => {
    complete()
    view.clearTimeout(presentationTimer)
    presentationTimer = view.setTimeout(() => { pages.forEach(page => { page.style.removeProperty('opacity'); page.style.removeProperty('visibility') }) }, 0)
  }
  preference.addEventListener('change', settlePreference)
  control.addEventListener('click', transition)
  return () => { pending = undefined; view.clearTimeout(presentationTimer); preference.removeEventListener('change', settlePreference); control.removeEventListener('click', transition); pages.forEach((page, index) => { page.hidden = initialHidden[index] }); control.textContent = initialLabel; control.disabled = initialDisabled }
}
function routeSharedDemo(root) {
  const scene = root.querySelector('[data-motion-route-shared-media]')
  const control = root.querySelector('[data-demo-route-next]')
  const media = scene.querySelector('[data-motion-shared-media]')
  const compact = scene.querySelector('[data-demo-shared-compact]')
  const originalParent = media.parentNode
  const originalNext = media.nextSibling
  const initialLabel = control.textContent
  const initialDetail = scene.hasAttribute('data-demo-detail')
  const expanded = scene.querySelector('[data-demo-shared-expanded]')
  let isExpanded = false
  const transition = () => scene.dispatchEvent(new CustomEvent('motion:route-shared', { detail: { mutate() {
    isExpanded = !isExpanded
    ;(isExpanded ? expanded : compact).append(media)
    scene.toggleAttribute('data-demo-detail', isExpanded)
    control.textContent = isExpanded ? 'Return to overview' : 'Open detail page'
  } } }))
  control.addEventListener('click', transition)
  return () => { control.removeEventListener('click', transition); originalParent.insertBefore(media, originalNext); scene.toggleAttribute('data-demo-detail', initialDetail); control.textContent = initialLabel }
}
function routeRestoreDemo(root) {
  const scene = root.querySelector('[data-motion-route-scroll-restore]')
  const view = scene.ownerDocument.defaultView
  const save = root.querySelector('[data-demo-scroll-save]')
  const leave = root.querySelector('[data-demo-scroll-leave]')
  const restore = root.querySelector('[data-demo-scroll-restore]')
  const status = root.querySelector('[data-demo-scroll-status]')
  const initialStatus = status.textContent
  const initialDisabled = restore.disabled
  let saved = 0
  const remember = () => { saved = view.scrollY; status.textContent = 'Reading position saved'; restore.disabled = false }
  const depart = () => view.scrollTo({ top: 0, behavior: 'instant' })
  const returnToReading = () => { scene.dispatchEvent(new CustomEvent('motion:route-complete', { detail: { top: saved } })); status.textContent = 'Reading position restored' }
  save.addEventListener('click', remember)
  leave.addEventListener('click', depart)
  restore.addEventListener('click', returnToReading)
  return () => { save.removeEventListener('click', remember); leave.removeEventListener('click', depart); restore.removeEventListener('click', returnToReading); status.textContent = initialStatus; restore.disabled = initialDisabled; saved = 0 }
}
export const demoControllers = Object.freeze({ 'flip-list-reorder': reorderDemo, 'route-fade': routeFadeDemo, 'route-shared-media': routeSharedDemo, 'route-scroll-restore': routeRestoreDemo })
export function mountDemoController(id, root = document) { return demoControllers[id]?.(root) ?? (() => {}) }
export function demoControllerSource(id) { const controller = demoControllers[id]; return controller ? `const cleanupDemoControls = (${controller.toString()})(document)` : 'const cleanupDemoControls = () => {}' }
