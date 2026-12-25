import { MarkGithubIcon } from '@primer/octicons-react';
import { Asterisk, Check, Code2 } from 'lucide-react';

import { LOGO_URL, REPOSITORY_URL } from '../../shared/constants';
import type { ContentProps } from '../../shared/types';
import { StartButton } from '../../shared/ui/StartButton';
import { GradientText } from '../../styles/shared';
import { HeroCopy, HeroSection, HeroVisual, SecondaryButton } from './Hero.styles';

export function Hero({ content: t }: ContentProps) {
  return (
    <HeroSection aria-labelledby="hero-title">
      <HeroCopy>
        <h1 id="hero-title">
          {t.heroFirst}
          <br />
          {t.heroSecond} <GradientText>{t.heroAccent}</GradientText>
        </h1>
        <p className="hero-description">{t.heroDescription}</p>
        <div className="hero-actions">
          <StartButton label={t.start} />
          <SecondaryButton href={REPOSITORY_URL}>
            <MarkGithubIcon size={17} aria-hidden="true" />
            {t.exploreGithub}
          </SecondaryButton>
        </div>
      </HeroCopy>
      <HeroVisual aria-label={t.workflowDescription}>
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="visual-grid" />
        <div className="visual-label label-top">
          <span /> {t.connected}
        </div>
        <div className="connection connection-left" />
        <div className="connection connection-right" />
        <div className="connection connection-bottom" />
        <div className="flow-node node-plan">
          <span className="node-icon">
            <Asterisk size={20} aria-hidden="true" />
          </span>
          <span>
            <small>{t.think}</small>
            <strong>{t.visualPlan}</strong>
          </span>
        </div>
        <div className="flow-node node-code">
          <span className="node-icon code-icon">
            <Code2 size={18} aria-hidden="true" />
          </span>
          <span>
            <small>{t.create}</small>
            <strong>{t.visualBuild}</strong>
          </span>
        </div>
        <div className="flow-node node-review">
          <span className="node-icon">
            <Check size={20} aria-hidden="true" />
          </span>
          <span>
            <small>{t.refine}</small>
            <strong>{t.visualReview}</strong>
          </span>
        </div>
        <div className="center-mark">
          <div className="center-mark-inner">
            <img src={LOGO_URL} alt="" />
          </div>
        </div>
        <div className="visual-label label-bottom">
          <span className="tiny-square" /> {t.connectedWorkflow} <span className="visual-index">NEXO / 01</span>
        </div>
      </HeroVisual>
    </HeroSection>
  );
}
