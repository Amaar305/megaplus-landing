import { $, $$ } from '../utils/dom';

/**
 * Accordion built on native <details> (works without JS), enhanced with a smooth
 * height animation and single-open behaviour.
 */
export function initFaq(): void {
  const items = $$<HTMLDetailsElement>('[data-faq]');

  items.forEach((item) => {
    const summary = $('summary', item);
    if (!summary) return;
    if (item.open) item.dataset.expanded = 'true';

    summary.addEventListener('click', (e) => {
      e.preventDefault();
      const opening = !item.open;
      items.forEach((other) => other !== item && close(other));
      if (opening) open(item);
      else close(item);
    });
  });
}

function open(item: HTMLDetailsElement) {
  item.open = true;
  requestAnimationFrame(() => (item.dataset.expanded = 'true'));
}

function close(item: HTMLDetailsElement) {
  if (!item.open) return;
  item.dataset.expanded = 'false';
  window.setTimeout(() => {
    if (item.dataset.expanded === 'false') item.open = false;
  }, 300);
}
