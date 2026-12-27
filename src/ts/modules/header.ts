import { $, $$ } from '../utils/dom';

/** Glass header on scroll, mobile drawer, and active-section highlighting. */
export function initHeader(): void {
  const header = $('[data-header]');
  if (!header) return;

  const onScroll = () => header.setAttribute('data-scrolled', String(window.scrollY > 12));
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  initMobileMenu();
  initScrollSpy();
}

function initMobileMenu(): void {
  const toggle = $<HTMLButtonElement>('[data-menu-toggle]');
  const menu = $('[data-menu]');
  if (!toggle || !menu) return;
  const iconOpen = $('[data-icon-open]', toggle);
  const iconClose = $('[data-icon-close]', toggle);

  const setOpen = (open: boolean) => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (iconOpen) iconOpen.hidden = open;
    if (iconClose) iconClose.hidden = !open;
  };

  toggle.addEventListener('click', () => setOpen(menu.hasAttribute('hidden')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
}

function initScrollSpy(): void {
  const links = $$<HTMLAnchorElement>('[data-nav]');
  const targets = links
    .map((a) => (a.hash ? document.getElementById(a.hash.slice(1)) : null))
    .filter((el): el is HTMLElement => !!el);
  if (!targets.length) return;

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
    { rootMargin: '-45% 0px -50% 0px' },
  );
  targets.forEach((t) => observer.observe(t));
}
