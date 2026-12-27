import { $, prefersReducedMotion } from '../utils/dom';

/** Decorative "incoming transfers" feed on the wallet-funding card. */
const SAMPLE = [
  { bank: 'Access Bank', amount: 15000 },
  { bank: 'Kuda', amount: 3500 },
  { bank: 'Moniepoint', amount: 50000 },
  { bank: 'Zenith Bank', amount: 10000 },
  { bank: 'PalmPay', amount: 2000 },
  { bank: 'First Bank', amount: 25000 },
  { bank: 'UBA', amount: 7500 },
];

export function initCreditFeed(): void {
  const feed = $('[data-credit-feed]');
  if (!feed || prefersReducedMotion()) return;
  const template = feed.firstElementChild;
  if (!template) return;

  let i = 0;
  let timer = 0;

  const push = () => {
    const { bank, amount } = SAMPLE[i++ % SAMPLE.length];
    const row = template.cloneNode(true) as HTMLElement;
    const title = $('[data-feed-title]', row);
    const value = $('[data-feed-amount]', row);
    if (title) title.textContent = `Transfer from ${bank}`;
    if (value) value.textContent = `+₦${amount.toLocaleString('en-NG')}`;
    row.classList.add('animate-credit-in');
    feed.prepend(row);
    while (feed.children.length > 2) feed.lastElementChild?.remove();
  };

  new IntersectionObserver(([entry]) => {
    window.clearInterval(timer);
    if (entry.isIntersecting) timer = window.setInterval(push, 3200);
  }).observe(feed);
}
