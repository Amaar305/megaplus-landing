import { $$ } from '../utils/dom';

/** Highlights the current section in the legal pages' table of contents. */
export function initToc(): void {
  const links = $$<HTMLAnchorElement>('[data-toc] a');
  if (!links.length) return;
  const sections = links
    .map((a) => document.getElementById(a.hash.slice(1)))
    .filter((el): el is HTMLElement => !!el);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          if (a.hash === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    },
    { rootMargin: '-20% 0px -70% 0px' },
  );
  sections.forEach((s) => observer.observe(s));
}
