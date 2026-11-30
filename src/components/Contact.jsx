import { useState } from 'react';
import { PROFILE } from '@/data/content';

// Web3Forms public access key (designed to be used client-side).
const FORM_KEY = 'aa93641f-6321-4167-b2a5-3a0824f9c5e9';

const MESSAGES = {
  sent: 'Message sent. I’ll reply to the email address you gave.',
  error: `The message didn’t send. Check your connection and try again, or email ${PROFILE.email} directly.`,
};

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: FORM_KEY, subject: `Portfolio message from ${data.name}` }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="section section--contact" id="contact" aria-labelledby="contact-title">
      <h2 className="section__title" id="contact-title">Get in touch</h2>
      <p className="section__lede">
        Hiring for machine learning, computer vision or MLOps? Email me, or send a message from here.
      </p>
      <p className="contact__email">
        <a href={`mailto:${PROFILE.email}`} data-detect="inbox">{PROFILE.email}</a>
      </p>

      <div className="split split--flush">
        <div className="split__aside">
          <ul className="link-list link-list--stacked">
            <li><a href={PROFILE.resume} download>Download résumé (PDF)</a></li>
            {PROFILE.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <form className="form split__main" onSubmit={onSubmit}>
          <div className="form__row">
            <label className="field">
              <span className="field__label">Your name</span>
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label className="field">
              <span className="field__label">Your email</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <label className="field">
            <span className="field__label">Message</span>
            <textarea name="message" rows={5} required />
          </label>
          <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} aria-hidden="true" />
          <div className="form__footer">
            <button className="button button--solid" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending message…' : 'Send message'}
            </button>
            <p className={`form__status form__status--${status}`} role="status" aria-live="polite">
              {MESSAGES[status] || ''}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
