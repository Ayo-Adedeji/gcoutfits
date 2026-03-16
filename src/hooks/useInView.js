import { useState, useEffect } from 'react';

/**
 * Returns true once the referenced element has entered the viewport.
 * Uses "once" semantics — stays true after first intersection.
 * Falls back to true immediately when IntersectionObserver is unavailable.
 *
 * @param {React.RefObject} ref
 * @param {IntersectionObserverInit} options
 * @returns {boolean} isVisible
 */
export default function useInView(ref, options = {}) {
  const supported = typeof IntersectionObserver !== 'undefined';

  const [isVisible, setIsVisible] = useState(!supported);

  useEffect(() => {
    if (!supported) return;

    const element = ref?.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, ...options }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, supported]);

  return isVisible;
}
