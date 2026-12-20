import { StartButton } from '../../shared/ui/StartButton';
import type { ContentProps } from '../../shared/utils/interfaces';
import { GradientText, SectionTitle } from '../../styles/shared';
import { ClosingPanel, ClosingSection } from './Closing.styles';

export function Closing({ content: t }: ContentProps) {
  return (
    <ClosingSection>
      <ClosingPanel>
        <div>
          <SectionTitle>
            {t.ready}
            <br />
            <GradientText>{t.flow}</GradientText>
          </SectionTitle>
          <p>{t.closing}</p>
        </div>
        <StartButton label={t.start} />
      </ClosingPanel>
    </ClosingSection>
  );
}
