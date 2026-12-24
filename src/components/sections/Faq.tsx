import { ChevronDown } from 'lucide-react';

import type { ContentProps } from '../../shared/utils/interfaces';
import { SectionHeading, SectionTitle } from '../../styles/shared';
import { FaqList, FaqSection } from './Faq.styles';

export function Faq({ content: t }: ContentProps) {
  return (
    <FaqSection id="faq" aria-labelledby="faq-title">
      <SectionHeading>
        <SectionTitle id="faq-title">
          {t.faqTitle}
          <br />
          <span className="muted-heading">{t.faqSubtitle}</span>
        </SectionTitle>
      </SectionHeading>
      <FaqList>
        {t.faqItems.map(({ question, answer }) => (
          <details key={question} name="faq">
            <summary>
              <span>{question}</span>
              <ChevronDown size={20} aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </FaqList>
    </FaqSection>
  );
}
