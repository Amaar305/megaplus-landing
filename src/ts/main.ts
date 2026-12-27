/** Landing page entry. Each module is a no-op when its markup isn't on the page. */
import { initHeader } from './modules/header';
import { initReveal } from './modules/reveal';
import { initCounters } from './modules/counters';
import { initFaq } from './modules/faq';
import { initTabs } from './modules/tabs';
import { initCopy } from './modules/copy';
import { initCreditFeed } from './modules/credit-feed';
import { initContactForm } from './modules/contact-form';

initHeader();
initReveal();
initCounters();
initFaq();
initTabs();
initCopy();
initCreditFeed();
initContactForm();
