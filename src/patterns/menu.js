import { getFocusable } from '../core/state.js'

export function createMenus({ gsap, root, reduced }) {
  return [...root.querySelectorAll('[data-motion-menu]')].map((menu) => {
    const ownerDocument = menu.ownerDocument
    const trigger = menu.querySelector('[data-motion-menu-trigger]')
    const panel = menu.querySelector('[data-motion-menu-panel]')
    const items = [...menu.querySelectorAll('[data-motion-menu-item]')]
    const closeControls = [...menu.querySelectorAll('[data-motion-menu-close]')]
    if (!trigger || !panel) return () => {}

    const authored = {
      hidden: panel.hidden,
      ariaHidden: panel.getAttribute('aria-hidden'),
      ariaExpanded: trigger.getAttribute('aria-expanded'),
      state: menu.dataset.state,
    }

    let open = false
    const timeline = gsap.timeline({ paused: true })
      .fromTo(panel, { autoAlpha: 0, yPercent: -4 }, {
        autoAlpha: 1,
        yPercent: 0,
        duration: reduced ? 0 : 0.45,
        ease: 'power3.out',
      })
      .from(items, {
        autoAlpha: 0,
        y: '1.25rem',
        stagger: reduced ? 0 : 0.06,
        duration: reduced ? 0 : 0.4,
        ease: 'power3.out',
      }, reduced ? 0 : '-=0.2')

    const setOpen = (next, options = {}) => {
      if (next === open) return
      const { restoreFocus = true } = options
      open = next
      trigger.setAttribute('aria-expanded', String(open))
      panel.setAttribute('aria-hidden', String(!open))
      ownerDocument.documentElement.toggleAttribute('data-motion-scroll-locked', open)

      // A zero-duration timeline is already complete when callbacks are
      // installed. Settle reduced motion directly so focus and hiding do not
      // depend on completion or reverse-completion events firing again.
      if (reduced) {
        timeline.pause()
        if (open) {
          panel.hidden = false
          menu.dataset.state = 'open'
          gsap.set(panel, { autoAlpha: 1, yPercent: 0 })
          gsap.set(items, { autoAlpha: 1, y: 0 })
          getFocusable(panel)[0]?.focus({ preventScroll: true })
        } else {
          if (restoreFocus && panel.contains(ownerDocument.activeElement)) {
            trigger.focus({ preventScroll: true })
          }
          panel.hidden = true
          menu.dataset.state = 'closed'
        }
        return
      }

      if (open) {
        panel.hidden = false
        menu.dataset.state = 'open'
        // Focus once the entrance has finished. The items animate from
        // autoAlpha 0, which is visibility:hidden, and a hidden element cannot
        // take focus -- focusing on a timer silently did nothing.
        timeline.eventCallback('onComplete', () => {
          if (!open) return
          getFocusable(panel)[0]?.focus({ preventScroll: true })
        })
        timeline.play(0)
      } else {
        menu.dataset.state = 'closing'
        timeline.eventCallback('onReverseComplete', () => {
          panel.hidden = true
          menu.dataset.state = 'closed'
        })
        timeline.reverse()
        // Only pull focus back when the menu owned it; a route change or an
        // outside click must not steal focus from wherever the user moved to.
        if (restoreFocus && panel.contains(ownerDocument.activeElement)) {
          trigger.focus({ preventScroll: true })
        }
      }
    }

    const onClick = () => setOpen(!open)
    const onClose = () => setOpen(false)
    const onPointerDown = (event) => {
      if (!open || menu.contains(event.target)) return
      setOpen(false, { restoreFocus: false })
    }
    const onKeydown = (event) => {
      if (event.key === 'Escape' && open) setOpen(false)
      if (event.key !== 'Tab' || !open) return

      const focusable = getFocusable(panel)
      const first = focusable[0]
      const last = focusable.at(-1)
      if (event.shiftKey && ownerDocument.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && ownerDocument.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    trigger.addEventListener('click', onClick)
    closeControls.forEach((control) => control.addEventListener('click', onClose))
    ownerDocument.addEventListener('keydown', onKeydown)
    ownerDocument.addEventListener('pointerdown', onPointerDown)
    menu.dataset.state = 'closed'
    panel.hidden = true
    trigger.setAttribute('aria-expanded', 'false')
    panel.setAttribute('aria-hidden', 'true')

    return () => {
      trigger.removeEventListener('click', onClick)
      closeControls.forEach((control) => control.removeEventListener('click', onClose))
      ownerDocument.removeEventListener('keydown', onKeydown)
      ownerDocument.removeEventListener('pointerdown', onPointerDown)
      ownerDocument.documentElement.removeAttribute('data-motion-scroll-locked')
      timeline.revert?.()
      timeline.kill()

      // Restore the authored markup rather than forcing the panel open. A
      // destroyed runtime must never leave an expanded menu on the page.
      if (authored.state === undefined) delete menu.dataset.state
      else menu.dataset.state = authored.state
      panel.hidden = authored.hidden
      if (authored.ariaHidden === null) panel.removeAttribute('aria-hidden')
      else panel.setAttribute('aria-hidden', authored.ariaHidden)
      if (authored.ariaExpanded === null) trigger.removeAttribute('aria-expanded')
      else trigger.setAttribute('aria-expanded', authored.ariaExpanded)
    }
  })
}
