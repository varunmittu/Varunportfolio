import { useState, type FormEvent } from 'react';
import { person, services } from '../content';

const OTHER = 'Something else';
const options = [...services.map((service) => service.name), OTHER];

type Status = 'idle' | 'sending' | 'sent' | 'failed';

export default function Brief() {
  const [need, setNeed] = useState(options[0]);
  const [other, setOther] = useState('');
  const [details, setDetails] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const topic = need === OTHER ? other.trim() || OTHER : need;
  const fallback = `mailto:${person.email}?subject=${encodeURIComponent(`Project: ${topic}`)}&body=${encodeURIComponent(
    `${details}\n\n${name}\n${email}`,
  )}`;

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    const trap = new FormData(event.currentTarget).get('_honey');
    setStatus('sending');
    try {
      // FormSubmit forwards the message to the inbox, so no key is stored on this site.
      const response = await fetch(`https://formsubmit.co/ajax/${person.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Portfolio: ${topic}`,
          _template: 'table',
          _honey: trap,
          name,
          email,
          need: topic,
          message: details,
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
      setStatus('sent');
      setDetails('');
      setOther('');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <form className="brief" onSubmit={send}>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="brief-options">
          {options.map((option) => (
            <label key={option}>
              <input type="radio" name="need" checked={need === option} onChange={() => setNeed(option)} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {need === OTHER && (
        <label className="brief-field brief-other">
          <span>What is it?</span>
          <input type="text" required maxLength={120} value={other} onChange={(e) => setOther(e.target.value)} />
        </label>
      )}
      <label className="brief-details">
        <span>What happens today, and what should happen instead?</span>
        <textarea
          rows={4}
          required
          maxLength={4000}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Orders come in on WhatsApp and we type them into a sheet by hand."
        />
      </label>
      <div className="brief-fields">
        <label className="brief-field">
          <span>Your name</span>
          <input type="text" autoComplete="name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="brief-field">
          <span>Your email</span>
          <input type="email" autoComplete="email" required maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
      </div>
      <input className="brief-trap" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="brief-actions">
        <button type="submit" className="button is-amber" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending' : 'Send message'}
        </button>
        <span role="status">
          {status === 'sent' && `Message sent. I’ll reply to ${email}.`}
          {status === 'failed' && (
            <>
              The message did not go through. Your text is still here, so you can <a href={fallback}>send it from your email app</a>.
            </>
          )}
        </span>
      </div>
      <p className="brief-note">Your message goes to my inbox through FormSubmit, a form delivery service.</p>
    </form>
  );
}
