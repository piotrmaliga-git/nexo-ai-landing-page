import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { LandingPage, emailEndpoint } from './pages/LandingPage';

for (const language of ['en', 'pl'] as const) {
  for (const theme of ['dark', 'light'] as const) {
    test(`${language} ${theme}: page and invalid contact form meet automated WCAG AA checks`, async ({ page }) => {
      await page.route(emailEndpoint, (route) => route.abort());
      const landing = new LandingPage(page, language);
      await landing.goto();
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      if (theme === 'light') await page.getByRole('button', { name: landing.content.light, exact: true }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await page.evaluate(() => document.fonts.ready);
      const scan = () => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect((await scan()).violations).toEqual([]);
      await landing.send.click();
      await expect(page.getByRole('alert')).toBeVisible();
      expect((await scan()).violations).toEqual([]);
    });
  }

  test(`${language}: keyboard skip link and language picker work`, async ({ page }) => {
    const landing = new LandingPage(page, language);
    await landing.goto();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: landing.content.skip, exact: true })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
    const languagePicker = page.getByLabel(new RegExp(`^${language.toUpperCase()},`));
    await languagePicker.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Polski', exact: true })).toBeVisible();
    expect(
      (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()).violations,
    ).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Polski', exact: true })).toBeHidden();
    await expect(languagePicker).toBeFocused();
    await page.setViewportSize({ width: 390, height: 844 });
    await landing.menuToggle.click();
    await expect(landing.navigation).toBeVisible();
    expect(
      (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()).violations,
    ).toEqual([]);
  });
}
