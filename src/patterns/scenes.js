import { scene } from './sequence.js'
export const pathLaunch = /* @__PURE__ */ scene((t, s) => {
  const [path] = s.path
  t.from(s.core, { scale: 0.3, rotation: -140, duration: 1.15, ease: 'back.out(1.35)' })
    .from(s.ring, { scale: 1.9, rotation: 145, opacity: 0, duration: 1.3, ease: 'power3.out' }, 0.1)
    .from(
      s.sparks,
      {
        scale: 0,
        rotation: 180,
        transformOrigin: 'center',
        stagger: 0.065,
        duration: 0.65,
        ease: 'back.out(2)',
      },
      0.25,
    )
    .to(s.trail, { opacity: 1, duration: 0.2 }, 0.4)
    .fromTo(path, { drawSVG: '0% 0%' }, { drawSVG: '82% 100%', duration: 2.1, ease: 'power1.inOut' }, 0.4)
    .to(
      s.vehicle,
      {
        motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true },
        duration: 2.1,
        ease: 'power1.inOut',
      },
      0.4,
    )
    .to(s.trail, { opacity: 0, duration: 0.4 }, 2.36)
})
export const discSpin = /* @__PURE__ */ scene((t, s) => {
  const vinyl = s.disc
  const cover = s.cover
  t.fromTo(
    vinyl,
    { xPercent: -23, rotation: -100 },
    { xPercent: 5, rotation: 720, duration: 2.3, ease: 'power2.inOut' },
  )
    .to(
      cover,
      { xPercent: -14, rotation: -14, yPercent: -7, scale: 0.8, duration: 0.65, ease: 'power3.out' },
      0,
    )
    .to(cover, { xPercent: 0, rotation: 0, yPercent: 0, scale: 1, duration: 0.7, ease: 'back.out(1.4)' }, 1.7)
    .to(vinyl, { xPercent: 0, duration: 0.45 }, 2.25)
})
export const layeredSunrise = /* @__PURE__ */ scene((t, s) => {
  const sun = s.sun
  const stops = s.stops
  const original = stops.map((el) => el.getAttribute('stop-color'))
  t.fromTo(sun, { y: 210, x: -120 }, { y: -116, x: 85, ease: 'power2.inOut', duration: 2.5 })
    .from(s.ridge, { y: 80, scale: 1.14, transformOrigin: 'center', duration: 2.7, ease: 'power2.out' }, 0)
    .from(s.foreground, { y: 135, duration: 1.8, ease: 'power2.out' }, 0)
    .to(
      stops,
      {
        attr: { 'stop-color': (i) => stops[i].dataset.motionLight },
        duration: 2.4,
      },
      0,
    )
    .to(sun, { y: 0, x: 0, duration: 1.5, ease: 'power2.inOut' }, 3)
    .to(stops, { attr: { 'stop-color': (i) => original[i] }, duration: 1.5 }, 3)
})
export const chartRedraw = /* @__PURE__ */ scene((t, s) => {
  const line = s.line
  t.fromTo(line, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.5, ease: 'power2.inOut' }, 0)
    .from(s.fill, { scaleY: 0, transformOrigin: 'center bottom', duration: 1.1, ease: 'power2.out' }, 0.6)
    .from(
      s.metrics,
      {
        opacity: 0,
        y: 45,
        rotationX: -95,
        transformOrigin: 'bottom',
        duration: 0.72,
        stagger: 0.13,
        ease: 'back.out(1.6)',
      },
      0,
    )
  const originals = s.metrics.map((node) => node.textContent)
  s.metrics.forEach((node, i) => {
    const text = originals[i]
    const match = /^([^\d.-]*)(-?[\d,]+(?:\.(\d+))?)([^\d]*)$/.exec(text)
    if (!match || node.children.length) return
    const value = { n: 0 }
    const digits = match[3]?.length ?? 0
    const format = new Intl.NumberFormat('en-GB', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
      useGrouping: match[2].includes(','),
    })
    t.to(
      value,
      {
        n: Number(match[2].replaceAll(',', '')),
        duration: 1.1,
        ease: 'power2.out',
        onUpdate() {
          node.textContent = match[1] + format.format(value.n) + match[4]
        },
        onComplete() {
          node.textContent = text
        },
      },
      i * 0.13,
    )
  })
  return () =>
    s.metrics.forEach((node, i) => {
      if (!node.children.length) node.textContent = originals[i]
    })
})

export const shutterReveal = /* @__PURE__ */ scene((t, s, root) => {
  const centered = root.dataset.motionShutterReveal === 'center'
  t.fromTo(
    s.strips,
    { scaleY: 1 },
    {
      scaleY: 0,
      duration: centered ? 0.87 : 0.64,
      stagger: { each: 0.065, from: centered ? 'center' : 'start' },
      ease: 'power3.inOut',
    },
  ).from(
    s.image,
    centered
      ? { scale: 1.3, xPercent: 5, duration: 1.6, ease: 'power2.out' }
      : { xPercent: 60, yPercent: -18, scale: 0.54, rotation: -15, duration: 1.45, ease: 'power3.out' },
    0.12,
  )
  if (s.mark.length) t.from(s.mark, { rotation: -180, duration: 1.4, ease: 'power2.inOut' }, 0.1)
  if (s.details.length)
    t.from(
      s.details,
      centered
        ? { scale: 0, rotation: -180, opacity: 0, duration: 0.75, stagger: 0.14, ease: 'back.out(2.6)' }
        : { y: 30, opacity: 0, duration: 0.55, stagger: 0.1, ease: 'back.out(1.6)' },
      0.65,
    )
})
