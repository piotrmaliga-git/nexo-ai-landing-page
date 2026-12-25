import { expect, test } from '@playwright/test';

import { LandingPage } from './pages/LandingPage';

test('production HTML exposes crawlable content and consistent discovery metadata without JavaScript', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:5188/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Great ideas');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    if (!canonical) throw new Error('Canonical URL is missing');
    expect(canonical).toMatch(/^https:\/\//);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /software development lifecycle/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary');
    const structuredData = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
    expect(structuredData).toMatchObject({
      '@type': 'WebSite',
      name: 'Nexo AI',
      url: canonical,
      inLanguage: ['en', 'pl'],
    });
    const robots = await page.request.get('/robots.txt');
    expect(robots.ok()).toBe(true);
    expect(await robots.text()).toContain(`Sitemap: ${canonical}sitemap.xml`);
    const sitemap = await page.request.get('/sitemap.xml');
    expect(sitemap.ok()).toBe(true);
    expect(await sitemap.text()).toContain(`<loc>${canonical}</loc>`);
  } finally {
    await context.close();
  }
});

for (const language of ['en', 'pl'] as const) {
  test(`${language}: language selection synchronizes document and social metadata`, async ({ page }) => {
    const landing = new LandingPage(page, language);
    await landing.goto();
    await expect(page).toHaveTitle(landing.content.pageTitle);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', landing.content.heroDescription);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', landing.content.pageTitle);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      'content',
      language === 'pl' ? 'pl_PL' : 'en_US',
    );
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', landing.content.pageTitle);
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute(
      'content',
      landing.content.heroDescription,
    );
  });
}
