import { css, styled } from 'styled-components';

import { container } from '../../styles/shared';

export const HeaderLayout = styled.header<{ $menuOpen: boolean }>`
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
    padding-bottom: ${({ $menuOpen }) => ($menuOpen ? '0' : '18px')};
    row-gap: 18px;
  }
  @media (max-width: 600px) {
    column-gap: 8px;
  }
`;

export const Navigation = styled.nav<{ $open: boolean }>`
  display: flex;
  align-items: center;
  gap: 32px;
  color: #b6bddc;
  font-size: 14px;
  font-weight: 500;
  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: color 0.2s ease;
  }
  a:hover {
    color: var(--cyan);
  }
  [data-theme='light'] & {
    color: #505b7f;
  }
  @media (max-width: 900px) {
    display: ${({ $open }) => ($open ? 'flex' : 'none')};
    order: 3;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    border-top: 1px solid var(--border);
    font-size: 14px;
    a {
      box-sizing: border-box;
      min-height: 48px;
      padding: 12px 0;
      line-height: 20px;
      border-bottom: 1px solid var(--border);
    }
    a:last-child {
      border-bottom: 0;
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
  @media (max-width: 600px) {
    gap: 6px;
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

export const MenuToggle = styled.button`
  ${control}
  width: 42px;
  display: none;
  align-items: center;
  justify-content: center;
  @media (max-width: 900px) {
    display: inline-flex;
  }
`;
