import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: process.env.SITE_URL || 'http://127.0.0.1:4173/',
    reducedMotion: 'reduce',
  },
  webServer: process.env.SITE_URL ? undefined : {
    command: 'npm run preview',
    url: 'http://127.0.0.1:4173/',
  },
})
