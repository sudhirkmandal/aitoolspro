import { useEffect, useRef } from 'react';

/**
 * Adds scroll-reveal animation to an element.
 * @param {string} cls  - extra class(es): 'from-left' | 'from-right'
 * @param {number} delay - ms delay after element enters viewport
 */
export default function useReveal(cls = '', delay = 0) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.classList.add('reveal', ...(cls ? cls.split(' ') : []));

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => el.classList.add('visible'), delay);
        obs.disconnect();
      }
    }, { threshold: 0.08 });

    obs.observe(el);
    return () => obs.disconnect();
  }, [cls, delay]);

  return ref;
}
