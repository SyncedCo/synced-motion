// Example application actions for the isolated catalogue previews.
export function connectFeedbackExample(stage) {
  const demo = stage.querySelector('[data-motion-demo]')
  if (!demo) return
  const drawer = stage.querySelector('[data-motion-drawer-slide]')
  const zoom = stage.querySelector('[data-motion-focus-zoom]')
  const amount = stage.querySelector('[data-motion-amount-pulse]')
  const layout = stage.querySelector('[data-motion-layout-reflow]')
  const success = stage.querySelector('[data-motion-success-burst]')
  if (drawer)
    drawer.querySelector('[data-motion-close]').onclick = () => {
      if (drawer.dispatchEvent(new Event('motion:close', { cancelable: true }))) drawer.close()
    }
  demo.onclick = () => {
    if (drawer) {
      drawer.showModal()
      drawer.dispatchEvent(new Event('motion:open'))
    }
    if (zoom) {
      const before = getComputedStyle(zoom).transform
      zoom.classList.toggle('detail')
      zoom.dispatchEvent(new CustomEvent('motion:zoom', { detail: before }))
    }
    if (amount) {
      const count = amount.querySelector('[data-motion-quantity]')
      count.textContent = String(Number(count.textContent) + 1)
      amount.querySelector('[data-motion-total]').textContent = '£' + Number(count.textContent) * 12
      amount.dispatchEvent(new CustomEvent('motion:amount', { detail: 0 }))
    }
    if (layout) {
      layout.dispatchEvent(new Event('motion:measure'))
      layout.prepend(layout.querySelectorAll('[data-motion-key]')[1])
      layout.dispatchEvent(new Event('motion:reflow'))
    }
    success?.dispatchEvent(new Event('motion:success'))
  }
  return () => {
    demo.onclick = null
    if (drawer) drawer.querySelector('[data-motion-close]').onclick = null
  }
}
