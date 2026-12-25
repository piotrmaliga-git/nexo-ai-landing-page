import type { Page } from '@playwright/test';

import { en } from '../../src/shared/i18n/en';
import { pl } from '../../src/shared/i18n/pl';

export const emailEndpoint = 'https://api.emailjs.com/api/v1.0/email/send';

export class LandingPage {
  readonly content;
  readonly email;
  readonly subject;
  readonly message;
  readonly send;
  readonly navigation;
  readonly menuToggle;

  constructor(
    readonly page: Page,
    readonly language: 'en' | 'pl',
  ) {
    this.content = language === 'en' ? en : pl;
    this.email = page.getByRole('textbox', { name: this.content.contactEmail, exact: false });
    this.subject = page.getByRole('textbox', { name: this.content.contactSubject, exact: false });
    this.message = page.getByRole('textbox', { name: this.content.contactMessage, exact: false });
    this.send = page.getByRole('button', { name: this.content.contactSend, exact: true });
    this.navigation = page.getByRole('navigation', { name: this.content.navigation, exact: true });
    this.menuToggle = page.getByRole('button', { name: this.content.openNavigation, exact: true });
  }

  async goto() {
    await this.page.addInitScript((language) => {
      if (!localStorage.getItem('nexo-language')) localStorage.setItem('nexo-language', language);
      if (!localStorage.getItem('nexo-theme')) localStorage.setItem('nexo-theme', 'dark');
    }, this.language);
    await this.page.goto('/');
    await this.page.getByRole('heading', { level: 1 }).waitFor();
  }

  async fillContact(email = 'person@outlook.com', subject = 'Website question', message = 'Please tell me more.') {
    await this.email.fill(email);
    await this.subject.fill(subject);
    await this.message.fill(message);
  }

  dismissNotification() {
    return this.page.getByRole('button', { name: this.content.contactDismissNotification }).click();
  }
}
