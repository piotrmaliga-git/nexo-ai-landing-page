import type { ContentProps } from '../../shared/utils/interfaces';
import { SectionTitle } from '../../styles/shared';
import {
  ContactActions,
  ContactDescription,
  ContactField,
  ContactForm,
  ContactInput,
  ContactIntro,
  ContactNote,
  ContactSection,
  ContactTextarea,
  SendButton,
} from './Contact.styles';

export function Contact({ content: t }: ContentProps) {
  return (
    <ContactSection id="contact" aria-labelledby="contact-title">
      <ContactIntro>
        <SectionTitle id="contact-title">{t.contactTitle}</SectionTitle>
        <ContactDescription>{t.contactDescription}</ContactDescription>
      </ContactIntro>
      <ContactForm onSubmit={(event) => event.preventDefault()}>
        <ContactField>
          <span>{t.contactEmail}</span>
          <ContactInput
            type="email"
            name="email"
            autoComplete="email"
            placeholder={t.contactEmailPlaceholder}
            required
          />
        </ContactField>
        <ContactField>
          <span>{t.contactSubject}</span>
          <ContactInput type="text" name="subject" placeholder={t.contactSubjectPlaceholder} required />
        </ContactField>
        <ContactField>
          <span>{t.contactMessage}</span>
          <ContactTextarea name="message" placeholder={t.contactMessagePlaceholder} rows={5} required />
        </ContactField>
        <ContactActions>
          <SendButton type="submit" disabled aria-describedby="contact-form-note">
            {t.contactSend}
          </SendButton>
          <ContactNote id="contact-form-note">{t.contactUnavailable}</ContactNote>
        </ContactActions>
      </ContactForm>
    </ContactSection>
  );
}
