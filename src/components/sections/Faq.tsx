import { ChevronDown } from 'lucide-react';

import { SectionHeading, SectionTitle } from '../../styles/shared';
import type { ContentProps } from '../../utils/interfaces';
import { FaqList, FaqSection } from './Faq.styles';

export function Faq({ content: t }: ContentProps) {
  return (
    <FaqSection id="faq" aria-labelledby="faq-title">
      <SectionHeading>
        <SectionTitle id="faq-title">{t.faqTitle}</SectionTitle>
        <p>{t.faqDescription}</p>
      </SectionHeading>
      <FaqList>
        {t.faqItems.map(({ question, answer }) => (
          <details key={question}>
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
