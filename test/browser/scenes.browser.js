import { expect, test } from '@playwright/test'

const cases = [
  ['path-launch', 'vehicle'],
  ['disc-spin', 'disc'],
  ['layered-sunrise', 'depth'],
  ['chart-redraw', 'line'],
  ['shutter-reveal', 'strip'],
  ['drawer-slide', 'drawer-slide'],
  ['amount-pulse', 'total'],
  ['success-burst', 'check'],
  ['focus-zoom', 'focus-zoom'],
  ['layout-reflow', 'key'],
]

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.waitForFunction(() => document.documentElement.dataset.harnessReady === 'true')
})

for (const [id, target] of cases) {
  test(id + ' handles repeated triggers and teardown', async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    const report = await page.evaluate((id) => window.motionHarness.mount(id), id)
    expect(report.errors).toEqual([])
    expect(report.skipped).toEqual([])
    await page.evaluate((id) => {
      const root = document.querySelector('[data-motion-' + id + ']')
      const fire = (type, detail) => root.dispatchEvent(new CustomEvent('motion:' + type, { detail }))
      if (id === 'drawer-slide') root.showModal()
      for (let i = 0; i < 2; i++) {
        if (id === 'drawer-slide') fire('open')
        else if (id === 'amount-pulse') fire('amount', 0)
        else if (id === 'success-burst') fire('success')
        else if (id === 'focus-zoom') fire('zoom', 'scale(2)')
        else if (id === 'layout-reflow') {
          fire('measure')
          root.prepend(root.querySelectorAll('[data-motion-key]')[1])
          fire('reflow')
        } else fire('play')
      }
    }, id)
    const active = page.locator('[data-motion-' + target + ']').first()
    await expect
      .poll(() =>
        active.evaluate((el) => (el.getAttribute('style') || '') + (el.getAttribute('transform') || '')),
      )
      .toMatch(/translate|matrix|stroke-dasharray|scale\(1,|scale\(1\.|rotate\(/)
    await page.evaluate(() => window.motionHarness.destroy())
    if (id === 'chart-redraw') await expect(page.locator('[data-motion-metric]')).toHaveText('12,340')
    if (id === 'drawer-slide') await expect(active).toBeVisible()
    const restored = await active.evaluate((el) => el.getAttribute('style'))
    await page.waitForTimeout(100)
    expect(await active.getAttribute('style')).toBe(restored)
    expect(errors).toEqual([])
  })
}

test('an interrupted drawer handoff closes exactly once', async ({ page }) => {
  await page.evaluate(() => {
    window.motionHarness.mount('drawer-slide')
    const dialog = document.querySelector('dialog')
    dialog.showModal()
    dialog.dispatchEvent(new Event('motion:open'))
    window.handoffs = 0
    dialog.dispatchEvent(
      new CustomEvent('motion:close', { cancelable: true, detail: () => window.handoffs++ }),
    )
  })
  await expect(page.locator('dialog')).toHaveAttribute('data-motion-leaving', '')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('dialog')).not.toBeVisible()
  await page.waitForTimeout(500)
  expect(await page.evaluate(() => window.handoffs)).toBe(1)
})

test('reduced motion skips counters and preserves native dismissal', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.evaluate(() => window.motionHarness.mount('chart-redraw', { reduced: true }))
  await page.locator('[data-motion-play]').click()
  await expect(page.locator('[data-motion-metric]')).toHaveText('12,340')
  await page.evaluate(() => {
    window.motionHarness.mount('drawer-slide', { reduced: true })
    document.querySelector('dialog').showModal()
  })
  await page.keyboard.press('Escape')
  await expect(page.locator('dialog')).not.toBeVisible()
})
