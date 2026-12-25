import { expect, test } from '@playwright/test'
const route = process.env.MOTION_DEMO_ROUTE || '/gallery-prototype/'

test.beforeEach(async ({ page }) => {
  await page.goto(route)
})

test('shows every real recipe as an illustrated, searchable card', async ({ page }) => {
  await expect(page.locator('[data-open-recipe]')).toHaveCount(70)
  await expect(page.locator('.prototype-poster')).toHaveCount(70)

  await page.getByLabel('Find a motion').fill('pointer')
  await expect(page.locator('[data-open-recipe]')).toHaveCount(6)
  await expect(page.getByRole('status')).toContainText('6 of 70')
})

test('switches the scoped palette without changing the route contract', async ({ page }) => {
  await page.getByLabel('Palette proposal').selectOption('night')
  await expect(page.locator('html')).toHaveAttribute('data-prototype-palette', 'night')
  await expect(page).toHaveURL(/palette=night/)
})

test('opens exactly one real preview and replays it', async ({ page }) => {
  await page.locator('[data-open-recipe="reveal-rise"]').click()
  await expect(page.locator('#prototype-preview')).toHaveCount(1)
  await expect(page.getByRole('heading', { name: 'Reveal rise', level: 1 })).toBeFocused()
  await expect(page.getByRole('status')).toContainText('preview ready', { ignoreCase: true })

  const before = await page.locator('#prototype-preview').getAttribute('src')
  await page.getByRole('button', { name: 'Replay' }).click()
  const after = await page.locator('#prototype-preview').getAttribute('src')
  expect(after).not.toBe(before)
})

test('returns focus and scroll position to the originating card on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const origin = page.locator('[data-open-recipe]').nth(30)
  await origin.scrollIntoViewIfNeeded()
  const before = await page.evaluate(() => window.scrollY)
  await origin.click()
  await page.getByRole('link', { name: 'Back to all motions' }).click()

  await expect(origin).toBeFocused()
  const after = await page.evaluate(() => window.scrollY)
  expect(Math.abs(after - before)).toBeLessThan(8)
})

test('passes reduced-motion simulation into the real preview', async ({ page }) => {
  await page.locator('[data-open-recipe="reveal-rise"]').click()
  await page.getByText('Accessibility and contract').click()
  await page.getByLabel('Simulate reduced motion').check()
  await expect(page.locator('#prototype-preview')).toHaveAttribute('src', /reduced=1/)
})

test('keeps the atlas within desktop and phone viewports with a visible first poster', async ({ page }) => {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }, { width: 360, height: 780 }]) {
    await page.setViewportSize(viewport)
    await page.goto(route)
    await expect(page.locator('[data-open-recipe]')).toHaveCount(70)
    const width = await page.evaluate(() => ({ content: document.documentElement.scrollWidth, viewport: innerWidth }))
    expect(width.content).toBeLessThanOrEqual(width.viewport)
    const poster = await page.locator('.prototype-poster').first().boundingBox()
    expect(poster.y + poster.height).toBeLessThanOrEqual(viewport.height)
    if (viewport.width < 400) expect(poster.width).toBeGreaterThan(280)
  }
})

test('provides executable plugin-aware setup with the selected parameters and styles', async ({ page }) => {
  await page.locator('[data-open-recipe="split-lines-rise"]').click()
  await page.getByText('Parameters', { exact: true }).click()
  await page.locator('#prototype-parameters input[name="start"]').fill('top 65%')
  await page.locator('#prototype-parameters input[name="start"]').press('Tab')
  await page.getByText('Integration code', { exact: true }).click()
  const code = await page.locator('#prototype-integration-code').innerText()
  expect(code).toContain("from '@syncedco/motion/full'")
  expect(code).toContain("import '@syncedco/motion/styles.css'")
  const calls = await page.evaluate((snippet) => {
    const setups = []
    const executable = snippet.split('\n').filter((line) => !line.startsWith('import ')).join('\n')
    new Function('createSyncedMotion', executable)((options) => {
      setups.push(options)
      return { destroy() { throw new Error('Setup disposed the animation immediately.') } }
    })
    return setups
  }, code)
  expect(calls).toHaveLength(1)
  expect(calls[0].parameterOverrides['split-lines-rise'].start).toBe('top 65%')
  await page.getByRole('link', { name: 'Back to all motions' }).click()
  await page.locator('[data-open-recipe="reveal-rise"]').click()
  await page.getByText('Integration code', { exact: true }).click()
  await expect(page.locator('#prototype-integration-code')).toContainText("from '@syncedco/motion'")
})

test('selects visible setup code when clipboard access is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => { throw new Error('Clipboard permission denied') } },
    })
  })
  await page.reload()
  await page.locator('[data-open-recipe="reveal-rise"]').click()
  await page.getByText('Integration code', { exact: true }).click()
  await page.getByRole('button', { name: 'Copy integration' }).click()
  await expect(page.locator('#copy-status')).toContainText('Clipboard access was blocked')
  await expect(page.locator('#prototype-integration-code')).toBeFocused()
  const selected = await page.evaluate(() => getSelection().toString())
  expect(selected).toBe(await page.locator('#prototype-integration-code').innerText())
})

