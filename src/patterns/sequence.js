// One interruptible sequence per mount. Late events run outside matchMedia's
// setup context, so explicitly revert their timelines and release listeners.
export function sequence({ root, gsap, parameters, reduced }, install) {
  const events = new AbortController()
  let current, restore
  const on = (el, name, handler) => el?.addEventListener(name, handler, { signal: events.signal })
  function stop() {
    current?.revert()
    current = undefined
    restore?.()
    restore = undefined
  }
  function play(build) {
    if (reduced) return
    stop()
    current = gsap.timeline()
    const undo = build(current)
    if (typeof undo === 'function') restore = undo
    if (parameters.speed !== 1) current.timeScale(parameters.speed)
  }
  const cleanup = install({ on, play, stop })
  return () => {
    events.abort()
    stop()
    cleanup?.()
  }
}

export function scene(build) {
  return (ctx) => {
    if (ctx.reduced) return
    const { root, slots } = ctx
    return sequence(ctx, ({ on, play, stop }) => {
      const start = () => play((t) => build(t, slots, root))
      on(root, 'motion:play', start)
      on(root, 'motion:stop', stop)
      for (const control of root.querySelectorAll('[data-motion-play]')) on(control, 'click', start)
      if (!root.hasAttribute('data-motion-manual')) start()
    })
  }
}
