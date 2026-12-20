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
