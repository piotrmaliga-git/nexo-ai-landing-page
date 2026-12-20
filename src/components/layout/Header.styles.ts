import { css, styled } from 'styled-components';

import { container } from '../../styles/shared';

export const HeaderLayout = styled.header`
  ${container}
  position: relative;
  z-index: 20;
  height: 94px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  border-bottom: 1px solid rgba(164, 174, 231, 0.1);
  [data-theme='light'] & {
    border-color: var(--border);
  }
  @media (max-width: 900px) {
    height: auto;
    flex-wrap: wrap;
    padding-block: 18px;
    row-gap: 18px;
  }
  @media (max-width: 600px) {
    column-gap: 8px;
  }
`;

export const Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: 32px;
  color: #b6bddc;
  font-size: 14px;
  font-weight: 500;
  a {
    transition: color 0.2s ease;
  }
  a:hover {
    color: var(--cyan);
  }
  a span {
    color: var(--dim);
    margin-left: 3px;
  }
  [data-theme='light'] & {
    color: #505b7f;
  }
  @media (max-width: 900px) {
    order: 3;
    width: 100%;
    gap: 24px;
  }
  @media (max-width: 600px) {
    gap: 14px;
    font-size: 13px;
    a {
      white-space: nowrap;
    }
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  @media (max-width: 900px) {
    margin-left: auto;
  }
`;

const control = css`
  min-height: 42px;
  border: 1px solid rgba(162, 171, 230, 0.25);
  border-radius: 6px;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  &:focus-visible {
    outline: 2px solid var(--cyan);
    outline-offset: 3px;
  }
  &:hover {
    border-color: var(--violet);
  }
`;

export const ThemeToggle = styled.button`
  ${control}
  width: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;
