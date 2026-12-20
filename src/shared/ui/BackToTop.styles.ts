import { styled } from 'styled-components';

export const BackToTopButton = styled.button`
  position: fixed;
  right: max(20px, env(safe-area-inset-right));
  bottom: max(20px, env(safe-area-inset-bottom));
  z-index: 10;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid rgba(164, 174, 231, 0.3);
  border-radius: 12px;
  background: #20264d;
  color: #f2f4ff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
  cursor: pointer;
  transition:
    background 0.2s ease,
    transform 0.2s ease;
  &:hover {
    background: #343a70;
    transform: translateY(-2px);
  }
  &:focus-visible {
    outline: 2px solid var(--cyan);
    outline-offset: 3px;
  }
  [data-theme='light'] & {
    background: #fff;
    color: #171c3b;
    border-color: rgba(57, 67, 117, 0.25);
  }
  [data-theme='light'] &:hover {
    background: #e9edfc;
  }
`;
