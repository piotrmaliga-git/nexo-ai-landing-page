import { keyframes, styled } from 'styled-components';

import { container } from '../../styles/shared';

const revealAnswer = keyframes`
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const FaqSection = styled.section`
  ${container}
  padding-block: 0 125px;
  @media (max-width: 600px) {
    padding-bottom: 90px;
  }
`;

export const FaqList = styled.div`
  display: grid;
  gap: 10px;
  details {
    border: 1px solid var(--border);
    border-radius: 9px;
    background: linear-gradient(140deg, rgba(28, 34, 72, 0.68), rgba(15, 19, 43, 0.6));
    transition: border-color 0.2s ease;
  }
  details[open],
  details:hover {
    border-color: rgba(142, 139, 233, 0.4);
  }
  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 22px 26px;
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.02em;
    cursor: pointer;
    list-style: none;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary:focus-visible {
    outline: 2px solid var(--cyan);
    outline-offset: 4px;
    border-radius: 9px;
  }
  summary svg {
    flex-shrink: 0;
    color: #a99cff;
    transition: transform 0.2s ease;
  }
  details[open] summary svg {
    transform: rotate(180deg);
  }
  details p {
    max-width: 760px;
    margin: 0;
    padding: 0 26px 24px;
    color: var(--muted);
    font-size: 15px;
    line-height: 1.7;
  }
  details[open] p {
    animation: ${revealAnswer} 220ms ease-out both;
  }
  [data-theme='light'] & details {
    background: linear-gradient(140deg, #fff, #edf0fc);
  }
  [data-theme='light'] & summary svg {
    color: #574ab0;
  }
  @media (max-width: 600px) {
    summary {
      padding: 18px 20px;
      font-size: 16px;
    }
    details p {
      padding: 0 20px 20px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    details[open] p {
      animation: none;
    }
  }
`;
