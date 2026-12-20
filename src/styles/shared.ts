import { css, styled } from 'styled-components';

export const container = css`
  width: min(1200px, calc(100% - 80px));
  margin-inline: auto;
  @media (max-width: 900px) {
    width: min(100% - 48px, 700px);
  }
  @media (max-width: 600px) {
    width: calc(100% - 36px);
  }
`;

export const GradientText = styled.span`
  background: linear-gradient(110deg, #a396ff 3%, #76aaf3 55%, #3fd8e6 100%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  [data-theme='light'] & {
    background-image: linear-gradient(110deg, #6354c5, #126f8c);
  }
`;

export const SectionTitle = styled.h2`
  font-size: clamp(38px, 4vw, 55px);
  line-height: 1.12;
  letter-spacing: -0.055em;
  margin-bottom: 0;
`;

export const TextLink = styled.a`
  color: #b3b0f6;
  font-size: 14px;
  font-weight: 700;
  transition: color 0.2s ease;
  span {
    padding-left: 6px;
  }
  &:hover {
    color: var(--cyan);
  }
  [data-theme='light'] & {
    color: #574ab0;
  }
`;

export const Button = styled.a`
  min-height: 49px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 25px;
  padding: 0 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 700;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    filter 0.2s ease;
  &:hover {
    transform: translateY(-2px);
  }
`;

export const PrimaryButton = styled(Button)`
  background: linear-gradient(110deg, #9b8cff, #72baf0);
  color: #10152f;
  &:hover {
    filter: brightness(1.1);
  }
`;

export const SecondaryButton = styled(Button)`
  border: 1px solid rgba(162, 171, 230, 0.25);
  gap: 10px;
  &:hover {
    border-color: var(--violet);
  }
  svg {
    width: 17px;
    height: 17px;
  }
`;
