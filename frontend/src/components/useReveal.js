import { useEffect, useRef } from 'react';

// Adds the class "in" the first time the element scrolls into view.
export default function useReveal(ready, threshold = 0.2) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add('in');
        observer.disconnect();
      }
    }, { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ready, threshold]);
  return ref;
}
