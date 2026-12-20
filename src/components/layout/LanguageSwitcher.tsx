import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useRef } from 'react';

import { LANGUAGES } from '../../shared/utils/constants';
import type { LanguageSwitcherProps } from '../../shared/utils/interfaces';
import type { Language } from '../../shared/utils/types';
import { LanguageOption, LanguageOptions, LanguagePicker, LanguageSummary } from './LanguageSwitcher.styles';

export function LanguageSwitcher({ label, language, onChange }: LanguageSwitcherProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const selected = LANGUAGES.find(({ code }) => code === language) ?? LANGUAGES[0];
  const SelectedFlag = selected.Flag;

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !detailsRef.current?.contains(event.target) && detailsRef.current) {
        detailsRef.current.open = false;
      }
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);

  function chooseLanguage(value: Language) {
    onChange(value);
    if (detailsRef.current) detailsRef.current.open = false;
    summaryRef.current?.focus();
  }

  return (
    <LanguagePicker
      ref={detailsRef}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && detailsRef.current?.open) {
          event.preventDefault();
          detailsRef.current.open = false;
          summaryRef.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
    >
      <LanguageSummary ref={summaryRef} aria-label={`${selected.code.toUpperCase()}, ${label}: ${selected.name}`}>
        <SelectedFlag className="flag" aria-hidden="true" focusable="false" />
        <span>{selected.code.toUpperCase()}</span>
        <ChevronDown className="chevron" size={15} aria-hidden="true" />
      </LanguageSummary>
      <LanguageOptions aria-label={label}>
        {LANGUAGES.map(({ code, name, Flag }) => (
          <LanguageOption
            key={code}
            type="button"
            lang={code}
            aria-pressed={language === code}
            onClick={() => chooseLanguage(code)}
          >
            <Flag className="flag" aria-hidden="true" focusable="false" />
            <span>{name}</span>
            {language === code && <Check size={16} aria-hidden="true" />}
          </LanguageOption>
        ))}
      </LanguageOptions>
    </LanguagePicker>
  );
}
