import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

import { BACK_TO_TOP_SCROLL_THRESHOLD } from '../../shared/utils/constants';
import type { LabelProps } from '../../shared/utils/interfaces';
import { BackToTopButton } from './BackToTop.styles';

function scrollToTop() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('main-content')?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
}

export function BackToTop({ label }: LabelProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > BACK_TO_TOP_SCROLL_THRESHOLD);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <BackToTopButton type="button" aria-label={label} title={label} onClick={scrollToTop}>
      <ArrowUp size={21} aria-hidden="true" />
    </BackToTopButton>
  );
}
