import { styled } from 'styled-components';

import { container } from '../../styles/shared';

export const FeaturesSection = styled.section`
  ${container}
  padding-block: 105px 125px;
  border-top: 1px solid var(--border);
  @media (max-width: 600px) {
    padding-block: 90px;
  }
`;

export const SectionHeading = styled.div`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 40px;
  margin-bottom: 48px;
  .muted-heading {
    color: #8c94bc;
  }
  & > p {
    max-width: 420px;
    margin-bottom: 4px;
    color: var(--muted);
    font-size: 16px;
    line-height: 1.75;
  }
  [data-theme='light'] & .muted-heading {
    color: #626f98;
  }
  @media (max-width: 600px) {
    display: block;
    & > p {
      margin-top: 25px;
    }
  }
`;

export const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  @media (max-width: 900px) {
    gap: 10px;
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const FeatureCard = styled.article`
  min-height: 290px;
  padding: 30px;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: linear-gradient(140deg, rgba(28, 34, 72, 0.68), rgba(15, 19, 43, 0.6));
  .feature-icon {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border: 1px solid rgba(142, 139, 233, 0.26);
    border-radius: 10px;
    background: rgba(139, 124, 255, 0.1);
    color: #a99cff;
  }
  &:nth-child(2) .feature-icon {
    color: var(--cyan);
  }
  h3 {
    margin: 30px 0 12px;
    font-size: 21px;
    letter-spacing: -0.03em;
  }
  p {
    min-height: 76px;
    color: var(--muted);
    font-size: 15px;
    line-height: 1.7;
  }
  [data-theme='light'] & {
    background: linear-gradient(140deg, #fff, #edf0fc);
  }
  [data-theme='light'] & .feature-icon {
    color: #574ab0;
  }
  [data-theme='light'] &:nth-child(2) .feature-icon {
    color: #00788a;
  }
  @media (max-width: 900px) {
    padding: 20px;
  }
  @media (max-width: 600px) {
    min-height: 0;
    padding: 24px;
    h3 {
      margin-top: 25px;
    }
    p {
      min-height: 0;
    }
  }
`;
