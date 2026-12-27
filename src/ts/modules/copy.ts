import { $, $$ } from '../utils/dom';

/** Copy-to-clipboard buttons: <button data-copy="text"><span data-copy-label>Copy</span></button> */
export function initCopy(): void {
  $$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    const label = $('[data-copy-label]', btn);
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy ?? '');
        if (label) label.textContent = 'Copied!';
      } catch {
        if (label) label.textContent = 'Copy failed';
      }
      window.setTimeout(() => {
        if (label) label.textContent = 'Copy';
      }, 1800);
    });
  });
}
