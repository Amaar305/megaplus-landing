import { $, $$ } from '../utils/dom';

/** Accessible tabs for the pricing section (arrow-key navigation included). */
export function initTabs(): void {
  const list = $('[data-tabs]');
  if (!list) return;
  const tabs = $$<HTMLButtonElement>('[data-tab]', list);
  const panels = $$('[data-panel]');

  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    });
    panels.forEach((p) => (p.hidden = p.dataset.panel !== tab.dataset.tab));
    if (focus) tab.focus();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      select(tabs[(i + step + tabs.length) % tabs.length], true);
    });
  });

  if (tabs[0]) select(tabs[0]);
}
