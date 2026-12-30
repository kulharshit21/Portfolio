import CopyButton from './CopyButton';
import { useState, type FormEvent } from 'react';
const email = 'kulharshit21@gmail.com';
export default function Contact() {
  const [status, setStatus] = useState('');
  const busy = status === 'Sending…';
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    for (const field of form.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement
    >('input,textarea')) {
      const value = field.value.trim();
      if (!value || (field.name === 'message' && value.length < 10)) {
        field.setCustomValidity(
          field.name === 'message'
            ? 'Write at least 10 characters.'
            : 'Enter a value.',
        );
        field.reportValidity();
        return;
      }
      data.set(field.name, value);
    }
    setStatus('Sending…');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(20000),
      });
      if (res.status === 429) {
        setStatus('Please wait a minute before trying again.');
        return;
      }
      if (!res.ok || (await res.json()).ok !== true) throw new Error();
      form.reset();
      setStatus('Message sent. Thank you!');
    } catch {
      setStatus(
        'Delivery unconfirmed. Please email me directly or try again in a minute.',
      );
    }
  }
  return (
    <section id="contact" className="split">
      <div>
        <h2>Contact</h2>
        <p>
          Open to six-month internships from January to June 2027 and full-time
          roles for 2027 graduates.
        </p>
        <div className="copy-line">
          <a href={'mailto:' + email}>{email}</a>
          <CopyButton label="email" value={email} />
        </div>
        <a href="mailto:hk0534@srmist.edu.in">hk0534@srmist.edu.in</a>
        <p>
          <a href="/Harshit-Kulkarni.pdf" download>
            Download résumé
          </a>
        </p>
      </div>
      <form
        onSubmit={send}
        onInput={(e) => {
          const field = e.target;
          if (
            field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement
          )
            field.setCustomValidity('');
          if (!busy) setStatus('');
        }}
      >
        <fieldset disabled={busy}>
          <label>
            Name
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              required
              maxLength={254}
            />
          </label>
          <label>
            Subject
            <input name="subject" required maxLength={150} />
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              rows={4}
              minLength={10}
              maxLength={1000}
            />
          </label>
          <button type="submit" className="primary">
            {busy ? 'Sending…' : 'Send message'}
          </button>
        </fieldset>
        <div role="status">{status}</div>
      </form>
    </section>
  );
}
