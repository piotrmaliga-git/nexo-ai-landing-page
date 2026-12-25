import { expect, test } from '@playwright/test';

import { LandingPage, emailEndpoint } from './pages/LandingPage';

for (const language of ['en', 'pl'] as const) {
  test.describe(language, () => {
    let landing: LandingPage;
    let browserErrors: string[];

    test.beforeEach(async ({ page }) => {
      browserErrors = [];
      page.on('pageerror', (error) => browserErrors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error' && /hydration|hydrating|Minified React error/i.test(message.text())) {
          browserErrors.push(message.text());
        }
      });
      await page.route(emailEndpoint, (route) => route.abort());
      landing = new LandingPage(page, language);
      await landing.goto();
      await expect(page.locator('html')).toHaveAttribute('lang', language);
    });

    test.afterEach(() => {
      expect(browserErrors, 'No uncaught errors or hydration failures').toEqual([]);
    });

    test('language and theme controls persist after reload', async ({ page }) => {
      await page.getByRole('button', { name: landing.content.light, exact: true }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      const next = language === 'en' ? 'pl' : 'en';
      await page.getByLabel(new RegExp(`^${language.toUpperCase()},`)).click();
      await page.getByRole('button', { name: next === 'pl' ? 'Polski' : 'English', exact: true }).click();
      await expect(page.locator('html')).toHaveAttribute('lang', next);
      await page.reload();
      await expect(page.locator('html')).toHaveAttribute('lang', next);
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    });

    test('desktop links navigate to sections and installation guide', async ({ page }) => {
      await landing.navigation.getByRole('link', { name: landing.content.contact, exact: true }).click();
      await expect(page).toHaveURL(/#contact$/);
      await expect(landing.email).toBeInViewport();
      await expect(landing.navigation.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute(
        'href',
        'https://github.com/piotrmaliga-git/nexo-ai',
      );
      await expect(page.getByRole('link', { name: landing.content.start, exact: true }).first()).toHaveAttribute(
        'href',
        /plugin\/README\.md#install-from-the-marketplace$/,
      );
    });

    test('mobile menu opens and closes when a link is selected', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await expect(landing.navigation).toBeHidden();
      await landing.menuToggle.click();
      await expect(landing.navigation).toBeVisible();
      await expect(page.getByRole('button', { name: landing.content.closeNavigation })).toHaveAttribute(
        'aria-expanded',
        'true',
      );
      await landing.navigation.getByRole('link', { name: landing.content.faq, exact: true }).click();
      await expect(page).toHaveURL(/#faq$/);
      await expect(landing.navigation).toBeHidden();
      await expect(landing.menuToggle).toHaveAttribute('aria-expanded', 'false');
    });

    test('FAQ expands answers and closes the previous answer', async ({ page }) => {
      const [first, second] = landing.content.faqItems;
      await page.getByText(first.question, { exact: true }).click();
      await expect(page.getByText(first.answer, { exact: true })).toBeVisible();
      await page.getByText(second.question, { exact: true }).click();
      await expect(page.getByText(second.answer, { exact: true })).toBeVisible();
      await expect(page.getByText(first.answer, { exact: true })).toBeHidden();
    });

    test('contact rejects missing, whitespace-only, and malformed fields without sending', async ({ page }) => {
      let requests = 0;
      await page.route(emailEndpoint, async (route) => {
        requests++;
        await route.abort();
      });
      await landing.send.click();
      for (const field of [landing.email, landing.subject, landing.message]) {
        await expect(field).toHaveAttribute('aria-invalid', 'true');
      }
      await expect(landing.email).toBeFocused();
      await expect(page.getByText(landing.content.contactFieldRequired, { exact: true })).toHaveCount(3);
      await landing.fillContact('not-an-email', '   ', '   ');
      await landing.send.click();
      await expect(page.getByText(landing.content.contactInvalidEmail, { exact: true })).toBeVisible();
      await expect(landing.subject).toHaveAttribute('aria-invalid', 'true');
      await expect(landing.message).toHaveAttribute('aria-invalid', 'true');
      expect(requests).toBe(0);
    });

    test('contact sends trimmed non-Gmail values, clears fields, and allows toast dismissal', async ({ page }) => {
      await page.route(emailEndpoint, (route) => route.fulfill({ status: 200, body: 'OK' }));
      await landing.fillContact('person@outlook.com', ' Website question ', ' Please tell me more. ');
      const request = page.waitForRequest(emailEndpoint);
      await landing.send.click();
      expect((await request).postDataJSON()).toMatchObject({
        service_id: 'service_fbcf74h',
        template_id: 'e2e-template',
        user_id: 'e2e-public-key',
        template_params: { email: 'person@outlook.com', title: 'Website question', message: 'Please tell me more.' },
      });
      await expect(page.getByRole('status')).toHaveText(new RegExp(landing.content.contactSuccess));
      for (const field of [landing.email, landing.subject, landing.message]) await expect(field).toHaveValue('');
      await landing.dismissNotification();
      await expect(page.getByRole('status')).toHaveCount(0);
    });

    test('failed delivery preserves fields and can be retried successfully', async ({ page }) => {
      let attempts = 0;
      await page.route(emailEndpoint, (route) => {
        attempts++;
        return route.fulfill({ status: attempts === 1 ? 500 : 200, body: attempts === 1 ? 'Unavailable' : 'OK' });
      });
      await landing.fillContact();
      await landing.send.click();
      await expect(page.getByRole('alert')).toContainText(landing.content.contactError);
      await expect(landing.email).toHaveValue('person@outlook.com');
      await expect(landing.subject).toHaveValue('Website question');
      await expect(landing.message).toHaveValue('Please tell me more.');
      await landing.send.click();
      await expect(page.getByRole('status')).toContainText(landing.content.contactSuccess);
      expect(attempts).toBe(2);
    });

    test('contact notifications expire after five seconds', async ({ page }) => {
      await page.clock.install();
      await page.clock.pauseAt(new Date(Date.now() + 1_000));
      await page.route(emailEndpoint, (route) => route.fulfill({ status: 200, body: 'OK' }));
      await landing.fillContact();
      await landing.send.click();
      await expect(page.getByRole('status')).toBeVisible();
      await page.clock.runFor(4_999);
      await expect(page.getByRole('status')).toBeVisible();
      await page.clock.runFor(1);
      await expect(page.getByRole('status')).toHaveCount(0);
      await landing.send.click();
      await expect(page.getByRole('alert')).toBeVisible();
      await page.clock.runFor(5_000);
      await expect(page.getByRole('alert')).toHaveCount(0);
    });

    test('contact disables sending controls while delivery is pending', async ({ page }) => {
      let releaseResponse!: () => void;
      const responseReady = new Promise<void>((resolve) => {
        releaseResponse = resolve;
      });
      let requests = 0;
      await page.route(emailEndpoint, async (route) => {
        requests++;
        await responseReady;
        await route.fulfill({ status: 200, body: 'OK' });
      });
      await landing.fillContact();
      await landing.send.click();
      try {
        await expect(page.getByRole('button', { name: landing.content.contactSending, exact: true })).toBeDisabled();
        for (const field of [landing.email, landing.subject, landing.message]) await expect(field).toBeDisabled();
      } finally {
        releaseResponse();
      }
      await expect(page.getByRole('status')).toContainText(landing.content.contactSuccess);
      await expect(landing.send).toBeEnabled();
      expect(requests).toBe(1);
    });
  });
}
