import { styled } from 'styled-components';

export const LanguagePicker = styled.details`
  position: relative;
`;

export const LanguageSummary = styled.summary`
  min-height: 42px;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 10px;
  border: 1px solid rgba(162, 171, 230, 0.25);
  border-radius: 6px;
  color: var(--text);
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
  list-style: none;
  &::-webkit-details-marker {
    display: none;
  }
  .flag {
    width: 20px;
    height: 14px;
    border-radius: 2px;
    flex: none;
  }
  &:hover {
    border-color: var(--violet);
  }
  &:focus-visible {
    outline: 2px solid var(--cyan);
    outline-offset: 3px;
  }
  details[open] & .chevron {
    transform: rotate(180deg);
  }
`;

export const LanguageOptions = styled.fieldset`
  position: absolute;
  margin: 0;
  top: calc(100% + 8px);
  right: 0;
  min-width: 156px;
  padding: 5px;
  border: 1px solid rgba(162, 171, 230, 0.25);
  border-radius: 8px;
  background: #171c39;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.22);
  [data-theme='light'] & {
    background: #fff;
    border-color: rgba(57, 67, 117, 0.2);
  }
`;

export const LanguageOption = styled.button`
  width: 100%;
  min-height: 42px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 9px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  .flag {
    width: 20px;
    height: 14px;
    border-radius: 2px;
    flex: none;
  }
  span {
    flex: 1;
  }
  &[aria-pressed='true'],
  &:hover {
    background: rgba(139, 124, 255, 0.16);
  }
  &:focus-visible {
    outline: 2px solid var(--cyan);
    outline-offset: -2px;
  }
`;
