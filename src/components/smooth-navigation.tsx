'use client';

import { useEffect, useRef, type ReactNode } from 'react';

function scrollToSection(event: MouseEvent) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  ) {
    return;
  }

  const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
  const href = link?.getAttribute('href');

  if (!href || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const destination = href === '#' ? document.documentElement : document.getElementById(href.slice(1));
  if (!destination) return;

  event.preventDefault();

  if (window.location.hash !== (href === '#' ? '' : href)) {
    window.history.pushState(null, '', href);
  }

  if (href === '#') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (destination.tabIndex === -1 && !destination.hasAttribute('tabindex')) {
    destination.tabIndex = -1;
    destination.addEventListener('blur', () => destination.removeAttribute('tabindex'), { once: true });
  }

  destination.focus({ preventScroll: true });
  destination.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function SmoothNavigation({ children }: { children: ReactNode }) {
  const navigation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = navigation.current;
    if (!element) return;

    element.addEventListener('click', scrollToSection);
    return () => element.removeEventListener('click', scrollToSection);
  }, []);

  return <div ref={navigation} className="contents">{children}</div>;
}
