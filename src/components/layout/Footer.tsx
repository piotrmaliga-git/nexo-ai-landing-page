import { Arrow } from '../../shared/ui/Arrow';
import { Brand } from '../../shared/ui/Brand';
import { REPOSITORY_URL } from '../../utils/constants';
import type { ContentProps } from '../../utils/interfaces';
import { FooterLayout } from './Footer.styles';

export function Footer({ content: t }: ContentProps) {
  return (
    <FooterLayout>
      <Brand />
      <p>{t.footer}</p>
      <a href={REPOSITORY_URL}>
        GitHub <Arrow />
      </a>
    </FooterLayout>
  );
}
