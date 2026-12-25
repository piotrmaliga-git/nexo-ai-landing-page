import { styled } from 'styled-components';

import { container } from '../../../styles/shared';

export const ContactSection = styled.section`
  ${container}
  padding-bottom: 115px;
  @media (max-width: 600px) {
    padding-bottom: 85px;
  }
`;

export const ContactIntro = styled.div`
  max-width: 760px;
  margin-inline: auto;
  text-align: center;
`;

export const ContactDescription = styled.p`
  max-width: 680px;
  margin: 18px auto 0;
  color: var(--muted);
  font-size: 17px;
  line-height: 1.7;
`;

export const ContactForm = styled.form`
  max-width: 720px;
  display: grid;
  gap: 22px;
  margin: 48px auto 0;
`;

export const ContactField = styled.label`
  display: grid;
  gap: 9px;
  color: var(--text);
  font-size: 14px;
  font-weight: 600;
`;

export const ContactFieldError = styled.span`
  color: #e64b4b;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.5;
`;

const field = `
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.035);
  color: var(--text);
  font: inherit;
  font-size: 15px;
  transition: border-color 0.2s ease;
  &::placeholder {
    color: var(--dim);
  }
  &:focus-visible {
    outline: 2px solid var(--cyan);
    outline-offset: 2px;
  }
  &[aria-invalid='true'] {
    border-color: #e64b4b;
  }
  [data-theme='light'] & {
    background: rgba(255, 255, 255, 0.8);
  }
`;

export const ContactInput = styled.input`
  ${field}
  min-height: 50px;
  padding: 0 14px;
`;

export const ContactTextarea = styled.textarea`
  ${field}
  min-height: 145px;
  padding: 14px;
  resize: vertical;
`;

export const ContactActions = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  @media (max-width: 600px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }
`;

export const SendButton = styled.button`
  min-height: 48px;
  padding: 0 22px;
  border: 0;
  border-radius: 7px;
  background: linear-gradient(110deg, #9b8cff, #72baf0);
  color: #10152f;
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  &:disabled {
    cursor: not-allowed;
    opacity: 0.65;
  }
  &:focus-visible {
    outline: 2px solid var(--cyan);
    outline-offset: 2px;
  }
`;

export const ContactNotification = styled.div<{ $kind: 'success' | 'error' }>`
  position: fixed;
  top: max(24px, env(safe-area-inset-top));
  right: max(24px, env(safe-area-inset-right));
  z-index: 40;
  width: min(400px, calc(100% - 48px));
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 14px 18px;
  background: var(--background);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--border);
  border-left: 4px solid ${({ $kind }) => ($kind === 'error' ? '#e64b4b' : 'var(--cyan)')};
  border-radius: 8px;
  color: var(--text);
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
  @media (max-width: 600px) {
    top: max(16px, env(safe-area-inset-top));
    right: max(16px, env(safe-area-inset-right));
    width: calc(100% - 32px);
  }
`;

export const DismissNotificationButton = styled.button`
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  &:hover {
    color: var(--text);
  }
  &:focus-visible {
    outline: 2px solid var(--cyan);
    outline-offset: 2px;
  }
`;
