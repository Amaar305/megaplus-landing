import { $ } from '../utils/dom';

/**
 * Contact form. GitHub Pages is static, so:
 *  - if `data-endpoint` is set (e.g. Formspree), the form is POSTed there as JSON;
 *  - otherwise the visitor's email app opens with the message pre-filled.
 */
export function initContactForm(): void {
  const form = $<HTMLFormElement>('[data-contact-form]');
  if (!form) return;
  const status = $('[data-form-status]', form);
  const submit = $<HTMLButtonElement>('[data-form-submit]', form);

  const setStatus = (msg: string, tone: 'ok' | 'error' | 'idle' = 'idle') => {
    if (!status) return;
    status.textContent = msg;
    status.className = `text-sm font-medium ${tone === 'ok' ? 'text-success' : tone === 'error' ? 'text-red-600' : 'text-muted'}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data._gotcha) return; // bot

    if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
      setStatus('Please fill in your name, email and message.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setStatus('Please enter a valid email address.', 'error');
      return;
    }

    const endpoint = form.dataset.endpoint?.trim();
    if (!endpoint) {
      const subject = encodeURIComponent(`[${data.topic}] Message from ${data.name}`);
      const body = encodeURIComponent(
        `${data.message}\n\n—\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || 'N/A'}`,
      );
      window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
      setStatus('Opening your email app…', 'ok');
      return;
    }

    if (submit) submit.disabled = true;
    setStatus('Sending…');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('Thanks! Your message has been sent. We’ll be in touch shortly.', 'ok');
    } catch {
      setStatus(`Something went wrong. Please email us at ${form.dataset.email}.`, 'error');
    } finally {
      if (submit) submit.disabled = false;
    }
  });
}
