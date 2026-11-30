import React, { useState } from 'react';
import { CONTACT_EMAIL } from '../config';

/**
 * Ways to send us an email that work even when the visitor has no mail app set up:
 * Gmail in the browser, the device's mail app, or copying the address and message.
 */
const EmailOptions = ({ subject, body = '', dark = false }) => {
  const [copied, setCopied] = useState(false);
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const copy = async () => {
    const text = body ? `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}` : CONTACT_EMAIL;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const ghost = dark
    ? 'border-2 border-white/25 text-white hover:border-white/60'
    : 'border-2 border-ink/15 bg-white text-ink hover:border-brand/50';

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <a href={gmail} target="_blank" rel="noopener noreferrer" className="btn btn-auto text-[15px]">Open in Gmail</a>
        <a href={mailto} className={`btn text-[15px] ${ghost}`}>Use my mail app</a>
        <button type="button" onClick={copy} className={`btn text-[15px] ${ghost}`}>{copied ? 'Copied ✓' : body ? 'Copy message' : 'Copy email'}</button>
      </div>
      <p className={`mt-2 text-[14px] ${dark ? 'text-white/70' : 'text-ink-soft'}`}>
        Send it to <span className="font-semibold">{CONTACT_EMAIL}</span>
      </p>
    </div>
  );
};

export default EmailOptions;
