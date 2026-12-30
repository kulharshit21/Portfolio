import { useEffect } from 'react';

export function useScrollMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (!reduced.matches && !entry.target.matches(':focus-within')) {
            entry.target.classList.add('in-view');
          }
        }
      },
      { rootMargin: '0px 0px -4% 0px' },
    );

    // Leave the initial viewport and direct links fully rendered.
    const targets = document.querySelectorAll(
      'main h2, .features article, .row, .split article, #skills dl, #education > div, #certifications ul, #competitions > div, #contact form',
    );
    for (const target of targets) {
      if (target.getBoundingClientRect().top >= window.innerHeight)
        observer.observe(target);
    }
    return () => observer.disconnect();
  }, []);
}
