import { $, $$, prefersReducedMotion } from '../utils/dom';

/** Count stat numbers up from zero when the stats band scrolls into view. */
export function initCounters(): void {
  const wrap = $('[data-stats]');
  if (!wrap || prefersReducedMotion()) return;
  const counters = $$('[data-count]', wrap);

  const format = (n: number, decimals: number) =>
    n.toLocaleString('en-NG', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  counters.forEach((el) => (el.textContent = format(0, Number(el.dataset.decimals) || 0)));

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      counters.forEach((el) => {
        const target = Number(el.dataset.count) || 0;
        const decimals = Number(el.dataset.decimals) || 0;
        const duration = 1400;
        let start = 0;
        const tick = (now: number) => {
          start ||= now;
          const t = Math.min(Math.max((now - start) / duration, 0), 1);
          const eased = 1 - Math.pow(1 - t, 4);
          el.textContent = format(target * eased, decimals);
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    },
    { threshold: 0.4 },
  );
  observer.observe(wrap);
}
