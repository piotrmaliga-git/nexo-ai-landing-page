import { REPOSITORY_URL } from '../../shared/constants';
import type { ContentProps } from '../../shared/types';
import { Arrow } from '../../shared/ui/Arrow';
import { GradientText, SectionTitle, TextLink } from '../../styles/shared';
import { ToolkitDescription, ToolkitList, ToolkitSection } from './Toolkit.styles';

export function Toolkit({ content: t }: ContentProps) {
  return (
    <ToolkitSection id="toolkit">
      <div>
        <SectionTitle>
          {t.builtWay}
          <br />
          <GradientText>{t.alreadyWork}</GradientText>
        </SectionTitle>
        <ToolkitDescription>{t.toolkitDescription}</ToolkitDescription>
        <TextLink href={REPOSITORY_URL}>
          {t.exploreRepo} <Arrow />
        </TextLink>
      </div>
      <ToolkitList>
        {t.items.map(([title, detail]) => (
          <div key={title}>
            <strong>{title}</strong>
            <p>{detail}</p>
          </div>
        ))}
      </ToolkitList>
    </ToolkitSection>
  );
}
