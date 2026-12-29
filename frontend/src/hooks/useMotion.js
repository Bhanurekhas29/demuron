import { useEffect } from 'react';
import '../styles/motion.css';

// Headings, cards and blocks that slide in as they are scrolled to.
// The Home hero and Who We Are have their own animations.
const TARGETS = [
  '.expertise-body > :is(p, h2)', '.trades > li',
  '.what > :is(p, h2)', '.what-card',
  '.advantage > :is(p, h2, a)', '.advantage-cards > li',
  '.work > :is(p, h2, a)', '.work-cards > li',
  '.clients > :is(h2, p, .clients-row)',
  '.together-banner', '.together-stats',
  '.about-page section:not(.au-hero) > :is(p, h2)',
  '.about-page section > ul > li',
  '.au-who > div', '.au-purpose > div', '.sv-core > article',
  '.sv-promise > div', '.sv-connect > div', '.au-connect > div', '.pj-connect > div',
  '.ct-touch > div > :not(ul)', '.ct-touch ul > li', '.ct-form', '.ct-office > *',
  '.footer-grid > *',
].join(',');

export default function useMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const seen = new WeakSet();
    const reveal = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach(({ target }, i) => {
        reveal.unobserve(target);
        // Items arriving together follow one another
        target.style.animationDelay = `${Math.min(i, 6) * 90}ms`;
        target.dataset.reveal = 'in';
      });
    }, { rootMargin: '0px 0px -40px 0px' });

    // Page content arrives after loading, so watch for new elements
    const scan = () => document.querySelectorAll(TARGETS).forEach((element) => {
      if (seen.has(element)) return;
      seen.add(element);
      element.dataset.reveal = 'wait';
      reveal.observe(element);
    });
    // Once shown, the element goes back to its own styles
    const done = ({ target, animationName }) => {
      if (animationName !== 'scroll-in' || !target.dataset.reveal) return;
      target.style.animationDelay = '';
      delete target.dataset.reveal;
    };

    scan();
    const added = new MutationObserver(scan);
    added.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('animationend', done);
    return () => {
      reveal.disconnect();
      added.disconnect();
      document.removeEventListener('animationend', done);
      document.querySelectorAll('[data-reveal]').forEach((element) => delete element.dataset.reveal);
    };
  }, []);
}
