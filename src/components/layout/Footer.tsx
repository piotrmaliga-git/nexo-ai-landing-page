import { MarkGithubIcon } from '@primer/octicons-react';

import { REPOSITORY_URL } from '../../shared/constants';
import type { ContentProps } from '../../shared/types';
import { Brand } from '../../shared/ui/Brand';
import { FooterLayout } from './Footer.styles';

export function Footer({ content: t }: ContentProps) {
  return (
    <FooterLayout>
      <Brand />
      <p>{t.footer}</p>
      <a href={REPOSITORY_URL}>
        <MarkGithubIcon size={16} aria-hidden="true" /> GitHub
      </a>
    </FooterLayout>
  );
}
