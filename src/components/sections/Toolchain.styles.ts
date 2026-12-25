import { styled } from 'styled-components';

import { container } from '../../styles/shared';

export const ToolchainSection = styled.section`
  ${container}
  padding-bottom: 125px;
  @media (max-width: 600px) {
    padding-bottom: 90px;
  }
`;

export const ToolchainList = styled.ul`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  margin: 0;
  padding: 0;
  list-style: none;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: rgba(139, 124, 255, 0.035);
  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }
`;

export const ToolchainItem = styled.li`
  min-width: 0;
  padding: 26px 20px;
  border-right: 1px solid var(--border);
  &:last-child {
    border-right: 0;
  }
  .toolchain-icon {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin-bottom: 22px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: rgba(139, 124, 255, 0.08);
    color: var(--violet);
  }
  h3 {
    margin: 0 0 12px;
    font-size: 17px;
    line-height: 1.4;
    letter-spacing: -0.02em;
  }
  p {
    margin: 0;
    color: var(--muted);
    font-size: 14px;
    line-height: 1.75;
  }
  [data-theme='light'] & .toolchain-icon {
    color: #574ab0;
  }
  @media (max-width: 1000px) {
    display: grid;
    grid-template-columns: 44px minmax(0, 1fr);
    gap: 18px;
    border-right: 0;
    border-bottom: 1px solid var(--border);
    &:last-child {
      border-bottom: 0;
    }
    .toolchain-icon {
      margin-bottom: 0;
    }
    h3 {
      margin-bottom: 8px;
    }
  }
`;
