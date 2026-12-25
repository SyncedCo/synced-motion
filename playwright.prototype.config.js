import { defineConfig, devices } from '@playwright/test'
export default defineConfig({
  testDir: './test/prototype', testMatch: '**/*.browser.js', fullyParallel: false, workers: 1,
  reporter: [['list'], ['json', { outputFile: '/tmp/synced-motion-prototype-results.json' }]],
  use: { baseURL: 'http://127.0.0.1:5201', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'mobile', testMatch: '**/gallery-rework.browser.js', use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium', channel: 'chrome' } },
    { name: 'reduced', testMatch: '**/gallery-rework.browser.js', use: { ...devices['Desktop Chrome'], channel: 'chrome', contextOptions: { reducedMotion: 'reduce' } } },
  ],
  webServer: { command: 'npx vite example --host 127.0.0.1 --port 5201 --strictPort', url: `http://127.0.0.1:5201${process.env.MOTION_DEMO_ROUTE || '/gallery-prototype/'}`, reuseExistingServer: false, timeout: 120000 },
})
