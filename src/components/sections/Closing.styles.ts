import { styled } from 'styled-components';

import { container, PrimaryButton } from '../../styles/shared';

export const ClosingSection = styled.section`
  ${container}
  padding-bottom: 100px;
  @media (max-width: 600px) {
    padding-bottom: 70px;
  }
`;

export const ClosingPanel = styled.div`
  position: relative;
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 35px;
  padding: 56px 60px;
  overflow: hidden;
  border: 1px solid rgba(148, 153, 236, 0.22);
  border-radius: 12px;
  background: radial-gradient(ellipse at 80% 50%, rgba(93, 82, 208, 0.23), transparent 48%), #141936;
  p:last-child {
    color: var(--muted);
    font-size: 16px;
    line-height: 1.6;
    margin: 18px 0 0;
  }
  [data-theme='light'] & {
    background: radial-gradient(ellipse at 80% 50%, rgba(123, 108, 225, 0.18), transparent 48%), #e9edfc;
  }
  @media (max-width: 600px) {
    display: block;
    padding: 38px 28px;
    ${PrimaryButton} {
      margin-top: 30px;
    }
  }
`;
