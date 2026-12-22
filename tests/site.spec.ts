import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { DEFAULT_RULE, getRule, rules, summarize } from '../lib/backtest'
import { projects } from '../lib/projects'

const pages = ['/', ...projects.map(({ slug }) => `/projects/${slug}`)]

for (const path of pages) {
  test(`${path} is accessible, fits the screen and has no errors`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })

    await page.goto(path)
    await expect(page.locator('h1')).toHaveCount(1)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)

    const { violations } = await new AxeBuilder({ page }).analyze()
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`)).toEqual([])
    expect(errors).toEqual([])
  })
}

test('name, pitch and work button are visible without scrolling', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toBeInViewport({ ratio: 1 })
  await expect(page.getByRole('link', { name: 'See my work' })).toBeInViewport({ ratio: 1 })
})

test('every internal link and image resolves', async ({ page, request }) => {
  const urls = new Set<string>()
  for (const path of pages) {
    await page.goto(path)
    const found = await page.evaluate(() => [
      ...Array.from(document.querySelectorAll('a'), (a) => a.href),
      ...Array.from(document.images, (image) => image.currentSrc || image.src),
      ...Array.from(
        document.querySelectorAll<HTMLMetaElement>('meta[property="og:image"]'),
        (meta) => new URL(meta.content).pathname,
      ),
    ])
    found.forEach((url) => urls.add(new URL(url, page.url()).href.split('#')[0]))
  }
  const origin = new URL(page.url()).origin
  for (const url of [...urls].filter((candidate) => candidate.startsWith(origin))) {
    expect((await request.get(url)).status(), url).toBe(200)
  }
})

test('the resume is a PDF and the old address redirects to it', async ({ request }) => {
  const response = await request.get('/projects/resume.pdf')
  expect(new URL(response.url()).pathname).toBe('/resume.pdf')
  expect(response.headers()['content-type']).toContain('application/pdf')
})

test('the PJM chart responds to the alert floor', async ({ page }) => {
  await page.goto('/projects/pjm-peak-predictor')
  await expect(page.getByText('70 of 70 peaks caught, 13.2 alerts per summer')).toBeVisible()
  await page.getByText('97th', { exact: true }).click()
  await expect(page.getByText('45 of 70 peaks caught, 4.9 alerts per summer')).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByText('57 of 70 peaks caught, 7.2 alerts per summer')).toBeVisible()
})

test('unknown projects return a helpful 404', async ({ page }) => {
  const response = await page.goto('/projects/does-not-exist')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('link', { name: 'See my work' })).toBeVisible()
})

test('headline PJM claims match the backtest data', () => {
  expect(summarize(getRule(DEFAULT_RULE))).toEqual({ caught: 70, total: 70, alertsPerSeason: '13.2' })
  expect(summarize(getRule('p90')).caught).toBe(68)
  expect(rules.every(({ seasons }) => seasons.length === 14)).toBe(true)
})
