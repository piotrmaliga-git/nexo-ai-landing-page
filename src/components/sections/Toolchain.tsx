import { MarkGithubIcon } from '@primer/octicons-react';
import { Bot, Cloud, FileText, Monitor } from 'lucide-react';
import type { ReactNode } from 'react';

import type { ContentProps, Translation } from '../../shared/types';
import { GradientText, SectionHeading, SectionTitle } from '../../styles/shared';
import { ToolchainItem, ToolchainList, ToolchainSection } from './Toolchain.styles';

const tools = [
  { key: 'copilot', icon: <Bot size={22} aria-hidden="true" /> },
  { key: 'openspec', icon: <FileText size={22} aria-hidden="true" /> },
  { key: 'github', icon: <MarkGithubIcon size={22} aria-hidden="true" /> },
  { key: 'playwright', icon: <Monitor size={22} aria-hidden="true" /> },
  { key: 'integrations', icon: <Cloud size={22} aria-hidden="true" /> },
] as const satisfies readonly { key: keyof Translation['toolchainItems']; icon: ReactNode }[];

export function Toolchain({ content: t }: ContentProps) {
  return (
    <ToolchainSection id="toolchain" aria-labelledby="toolchain-title">
      <SectionHeading>
        <SectionTitle id="toolchain-title">
          {t.toolchainTitle}
          <br />
          <GradientText>{t.toolchainSubtitle}</GradientText>
        </SectionTitle>
        <p>{t.toolchainDescription}</p>
      </SectionHeading>
      <ToolchainList>
        {tools.map(({ key, icon }) => (
          <ToolchainItem key={key}>
            <span className="toolchain-icon">{icon}</span>
            <div>
              <h3>{t.toolchainItems[key].name}</h3>
              <p>{t.toolchainItems[key].text}</p>
            </div>
          </ToolchainItem>
        ))}
      </ToolchainList>
    </ToolchainSection>
  );
}
