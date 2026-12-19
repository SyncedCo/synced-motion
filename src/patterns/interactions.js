import { sequence } from './sequence.js'

// The application opens the native dialog and decides what it contains.
export function drawerSlide(ctx) {
  const { root, gsap, reduced } = ctx
  if (root.localName !== 'dialog') return false
  return sequence(ctx, ({ on, play, stop }) => {
    let pending
    const sign = root.dataset.motionDrawerSlide === 'left' ? -1 : 1
    function close(after, value) {
      if (pending || !root.open) return
      const finish = () => {
        if (!pending) return
        pending = null
        root.removeAttribute('data-motion-leaving')
        if (root.open) root.close(value)
        after?.()
      }
      pending = finish
      if (reduced) return finish()
      root.setAttribute('data-motion-leaving', '')
      const xPercent = gsap.getProperty(root, 'xPercent') || 0
      play((t) =>
        t.fromTo(
          root,
          { xPercent },
          {
            xPercent: sign * 106,
            duration: 0.43,
            ease: 'power3.in',
            '--motion-shade': 0,
            onComplete: finish,
          },
        ),
      )
    }
    on(root, 'motion:open', (e) => {
      if (!root.open || pending) return
      play((t) => {
        // Read fresh slots for content inserted just before showModal().
        const parts = root.querySelectorAll('[data-motion-part]')
        const media = root.querySelectorAll('[data-motion-photo]')
        const from = e.detail
        const target = media[0]?.getBoundingClientRect()
        t.fromTo(
          root,
          { xPercent: sign * 108, '--motion-shade': 0 },
          { xPercent: 0, '--motion-shade': 1, duration: 0.68, ease: 'power4.out' },
        )
        if (parts.length)
          t.from(
            parts,
            { x: sign * 125, rotation: 2, opacity: 0, stagger: 0.055, duration: 0.51, ease: 'power3.out' },
            0.18,
          )
        if (ctx.slots.close.length)
          t.from(ctx.slots.close, { rotation: 180, scale: 0, duration: 0.55, ease: 'back.out(1.8)' }, 0.22)
        if (ctx.slots.heading.length)
          t.from(
            ctx.slots.heading,
            { y: -65, rotation: -7, opacity: 0, duration: 0.62, ease: 'back.out(1.8)' },
            0.1,
          )
        if (target && from)
          t.from(
            media[0],
            {
              x: from.left + from.width / 2 - target.left - target.width / 2,
              y: from.top + from.height / 2 - target.top - target.height / 2,
              rotation: -14,
              opacity: 0.1,
              scale: 0.32,
              duration: 0.72,
              ease: 'power3.out',
            },
            0.12,
          )
        else if (target)
          t.from(
            media,
            { rotation: -25, scale: 0.18, stagger: 0.075, duration: 0.62, ease: 'back.out(2.6)' },
            0.26,
          )
      })
    })
    on(root, 'motion:close', (event) => {
      if (!root.open || !event.cancelable || event.defaultPrevented) return
      event.preventDefault()
      close(typeof event.detail === 'function' ? event.detail : undefined)
    })
    on(root, 'cancel', (event) => {
      if (event.defaultPrevented || reduced) return
      event.preventDefault()
      close()
    })
    on(root, 'submit', (event) => {
      const method = event.submitter?.getAttribute('formmethod') ?? event.target.method
      if (reduced || event.defaultPrevented || method !== 'dialog') return
      event.preventDefault()
      close(undefined, event.submitter?.value)
    })
    on(root, 'click', (event) => {
      if (event.target !== root) return
      const box = root.getBoundingClientRect()
      if (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
      )
        close()
    })
    on(root, 'close', () => {
      if (!root.open) {
        stop()
        pending?.()
      }
    })
    return () => pending?.()
  })
}

export function amountPulse(ctx) {
  return sequence(ctx, ({ on, play }) => {
    on(ctx.root, 'motion:amount', (e) =>
      play((t) => {
        t.from(ctx.slots.total, {
          scale: 1.6,
          rotation: -8,
          transformOrigin: 'right center',
          duration: 0.48,
          ease: 'back.out(2.5)',
        })
        const changed = ctx.root.querySelectorAll('[data-motion-quantity]')[e.detail]
        if (changed) t.from(changed, { y: 15, scale: 1.9, duration: 0.42, ease: 'back.out(2)' }, 0)
      }),
    )
  })
}

export function successBurst(ctx) {
  const { mark, caption, particles } = ctx.slots
  return sequence(ctx, ({ on, play }) => {
    on(ctx.root, 'motion:success', () =>
      play((t) => {
        t.from(mark, { scale: 0, rotation: -210, duration: 0.8, ease: 'back.out(2.6)' })
          .from(caption, { y: 46, opacity: 0, duration: 0.58, ease: 'power4.out' }, 0.28)
          .fromTo(
            particles,
            { scale: 0, opacity: 1 },
            {
              scale: 1,
              x: (i) => Math.cos(i * 2.4) * (75 + i * 4),
              y: (i) => Math.sin(i * 2.4) * (80 + i * 3) - 38,
              rotation: (i) => i * 59,
              stagger: 0.009,
              duration: 0.7,
              ease: 'power3.out',
            },
            0.2,
          )
          .to(particles, { opacity: 0, y: '+=90', stagger: 0.009, duration: 0.7, ease: 'power1.in' }, 0.94)
      }),
    )
  })
}

export function focusZoom(ctx) {
  const { root } = ctx
  return sequence(ctx, ({ on, play }) => {
    on(root, 'motion:zoom', (e) => {
      if (typeof e.detail !== 'string') return
      play((t) =>
        t.fromTo(
          root,
          { transform: e.detail },
          {
            transform: getComputedStyle(root).transform,
            duration: 0.8,
            ease: 'power3.inOut',
            clearProps: 'transform',
          },
        ),
      )
    })
  })
}

export function layoutReflow(ctx) {
  const { root, Flip, gsap, reduced } = ctx
  if (reduced) return
  return sequence(ctx, ({ on, stop, play }) => {
    let before
    const rows = root.dataset.motionLayoutReflow === 'rows'
    const items = () => [...root.querySelectorAll('[data-motion-key]')]
    on(root, 'motion:measure', () => {
      stop()
      before = rows
        ? new Map(items().map((el) => [el.dataset.motionKey, el.getBoundingClientRect().top]))
        : Flip.getState(items())
    })
    on(root, 'motion:reflow', () => {
      if (!before) return
      const state = before
      before = null
      play((t) => {
        if (rows) {
          const nodes = items()
          const offsets = nodes.map(
            (el) => state.get(el.dataset.motionKey) - el.getBoundingClientRect().top || 0,
          )
          if (nodes.length)
            t.from(nodes, {
              y: (i) => offsets[i],
              opacity: 0.25,
              stagger: 0.055,
              duration: 0.63,
              ease: 'power3.out',
            })
        } else {
          const flip = Flip.from(state, {
            duration: 0.57,
            ease: 'power3.out',
            scale: true,
            stagger: 0.025,
            onEnter: (els) =>
              gsap.from(els, { y: 65, scale: 0.8, opacity: 0, stagger: 0.055, duration: 0.48 }),
          })
          t.add(flip, 0)
        }
      })
    })
  })
}
