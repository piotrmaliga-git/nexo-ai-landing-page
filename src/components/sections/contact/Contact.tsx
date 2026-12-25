import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { createPortal } from 'react-dom';

import type { ContentProps } from '../../../shared/types';
import { SectionTitle } from '../../../styles/shared';
import {
  ContactActions,
  ContactDescription,
  ContactField,
  ContactFieldError,
  ContactForm,
  ContactInput,
  ContactIntro,
  ContactNotification,
  DismissNotificationButton,
  ContactSection,
  ContactTextarea,
  SendButton,
} from './Contact.styles';
import { ContactEmailError, sendContactEmail } from './contactEmail';

export function Contact({ content: t }: ContentProps) {
  const sending = useRef(false);
  const emailInput = useRef<HTMLInputElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<'email' | 'subject' | 'message', 'required' | 'invalid'>>
  >({});
  const [notification, setNotification] = useState<{
    kind: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!notification) return;
    const timeout = window.setTimeout(() => setNotification(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [notification]);

  function notify(kind: 'success' | 'error', message: string) {
    setNotification({ kind, message });
  }

  function clearFieldError(field: 'email' | 'subject' | 'message') {
    setFieldErrors((errors) => ({ ...errors, [field]: undefined }));
    setNotification(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const errors: typeof fieldErrors = {};
    if (!email) errors.email = 'required';
    else if (emailInput.current?.validity.typeMismatch) errors.email = 'invalid';
    if (!subject) errors.subject = 'required';
    if (!message) errors.message = 'required';
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      notify('error', t.contactInvalidFields);
      const firstInvalid = form.elements.namedItem(errors.email ? 'email' : errors.subject ? 'subject' : 'message');
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }

    sending.current = true;
    setIsSending(true);
    setNotification(null);
    try {
      await sendContactEmail(email, subject, message);
      form.reset();
      notify('success', t.contactSuccess);
    } catch (error) {
      const unconfigured = error instanceof ContactEmailError && error.reason === 'unconfigured';
      notify('error', unconfigured ? t.contactUnavailable : t.contactError);
      console.error('Contact message sending failed', error);
    } finally {
      sending.current = false;
      setIsSending(false);
    }
  }

  return (
    <ContactSection id="contact" aria-labelledby="contact-title">
      <ContactIntro>
        <SectionTitle id="contact-title">{t.contactTitle}</SectionTitle>
        <ContactDescription>{t.contactDescription}</ContactDescription>
      </ContactIntro>
      <ContactForm onSubmit={handleSubmit} noValidate aria-busy={isSending}>
        <ContactField>
          <span>
            {t.contactEmail} <span aria-hidden="true">*</span>
          </span>
          <ContactInput
            ref={emailInput}
            type="email"
            name="email"
            autoComplete="email"
            placeholder={t.contactEmailPlaceholder}
            disabled={isSending}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            onChange={() => clearFieldError('email')}
            required
          />
          {fieldErrors.email && (
            <ContactFieldError id="contact-email-error">
              {fieldErrors.email === 'required' ? t.contactFieldRequired : t.contactInvalidEmail}
            </ContactFieldError>
          )}
        </ContactField>
        <ContactField>
          <span>
            {t.contactSubject} <span aria-hidden="true">*</span>
          </span>
          <ContactInput
            type="text"
            name="subject"
            placeholder={t.contactSubjectPlaceholder}
            disabled={isSending}
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
            onChange={() => clearFieldError('subject')}
            required
          />
          {fieldErrors.subject && (
            <ContactFieldError id="contact-subject-error">{t.contactFieldRequired}</ContactFieldError>
          )}
        </ContactField>
        <ContactField>
          <span>
            {t.contactMessage} <span aria-hidden="true">*</span>
          </span>
          <ContactTextarea
            name="message"
            placeholder={t.contactMessagePlaceholder}
            rows={5}
            disabled={isSending}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
            onChange={() => clearFieldError('message')}
            required
          />
          {fieldErrors.message && (
            <ContactFieldError id="contact-message-error">{t.contactFieldRequired}</ContactFieldError>
          )}
        </ContactField>
        <ContactActions>
          <SendButton type="submit" disabled={isSending}>
            {isSending ? t.contactSending : t.contactSend}
          </SendButton>
        </ContactActions>
      </ContactForm>
      {notification &&
        createPortal(
          <ContactNotification
            role={notification.kind === 'error' ? 'alert' : 'status'}
            aria-live={notification.kind === 'error' ? 'assertive' : 'polite'}
            aria-atomic="true"
            $kind={notification.kind}
          >
            <span>{notification.message}</span>
            <DismissNotificationButton
              type="button"
              aria-label={t.contactDismissNotification}
              title={t.contactDismissNotification}
              onClick={() => setNotification(null)}
            >
              <X size={18} aria-hidden="true" />
            </DismissNotificationButton>
          </ContactNotification>,
          document.body,
        )}
    </ContactSection>
  );
}
