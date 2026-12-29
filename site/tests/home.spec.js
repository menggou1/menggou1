import { test, expect } from '@playwright/test'

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`Home at ${width}px`, async ({ page }) => {
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('requestfailed', request => errors.push(request.url()))
    page.on('response', response => {
      if (response.status() >= 400) errors.push(response.url())
    })
    await page.setViewportSize({ width, height: 850 })
    await page.goto('./')
    await expect(page.locator('h1')).toContainText('Lexible')
    await expect(page.locator('article h3 a')).toHaveText([
      'FocusTodo-Local', 'Xmind Web Viewer', 'Electricity Monitor',
    ])
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(await page.evaluate(() => [...document.images].every(img => img.naturalWidth > 0))).toBe(true)
    expect(await page.evaluate(() => performance.getEntriesByType('resource')
      .some(entry => entry.name.endsWith('/images/lake.svg')))).toBe(true)
    await page.locator('.cta').click()
    await expect(page.locator('#projects h2')).toBeInViewport()
    for (const id of ['tools', 'about', 'home']) {
      const anchor = page.locator(`nav a[href="#${id}"]`)
      await anchor.click()
      await expect(anchor).toHaveAttribute('aria-current', 'location')
      await expect(page.locator('#' + id)).toBeInViewport()
    }
    expect(errors).toEqual([])
  })
}

test('System theme and persistent override', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('./')
  const toggle = page.getByRole('button', { name: '深色模式' })
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await toggle.click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
})
