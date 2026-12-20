import { Code2, Command, Sparkles } from 'lucide-react';

import { Arrow } from '../../shared/ui/Arrow';
import { REPOSITORY_URL } from '../../shared/utils/constants';
import type { ContentProps, Translation } from '../../shared/utils/interfaces';
import { SectionHeading, SectionTitle, TextLink } from '../../styles/shared';
import { FeatureCard, FeatureGrid, FeaturesSection } from './Features.styles';

const cards = [
  { key: 'orchestrator', icon: Command, href: `${REPOSITORY_URL}/blob/main/.github/agents/orchestrator.agent.md` },
  { key: 'executor', icon: Code2, href: `${REPOSITORY_URL}/blob/main/.github/agents/executor.agent.md` },
  { key: 'skills', icon: Sparkles, href: `${REPOSITORY_URL}#skills` },
] as const satisfies readonly { key: keyof Translation['cards']; icon: typeof Command; href: string }[];

export function Features({ content: t }: ContentProps) {
  return (
    <FeaturesSection id="how-it-works">
      <SectionHeading>
        <SectionTitle>
          {t.less}
          <br />
          <span className="muted-heading">{t.more}</span>
        </SectionTitle>
        <p>{t.ideaDescription}</p>
      </SectionHeading>
      <FeatureGrid>
        {cards.map(({ key, icon: Icon, href }) => {
          const card = t.cards[key];
          return (
            <FeatureCard key={key}>
              <span className="feature-icon">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <TextLink href={href}>
                {card.link} <Arrow />
              </TextLink>
            </FeatureCard>
          );
        })}
      </FeatureGrid>
    </FeaturesSection>
  );
}
