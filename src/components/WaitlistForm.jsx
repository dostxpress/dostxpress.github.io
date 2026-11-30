import React, { useEffect, useState } from 'react';
import { CITIES, WAITLIST_ENDPOINT, CONTACT_EMAIL } from '../config';
import { Arrow } from './Doodles';
import EmailOptions from './EmailOptions';

const ROLES = [
  ['send', 'Send things'],
  ['carry', 'Carry & earn'],
  ['both', 'Both'],
];

const KEY = 'dx-waitlist-joined';

const chevron = (dark) => `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${dark ? '#ffffff' : '#1B2140'}' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6-6'/></svg>`,
)}")`;

const isContact = (v) => {
  const s = v.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return true;
  return /^\+?[\d\s-]{10,15}$/.test(s) && s.replace(/\D/g, '').length >= 10;
};

/**
 * Beta waitlist sign-up.
 * - compact: one-line version used inside the hero route card (route + role come from props).
 * - full: name, contact, city and role, used in the footer.
 * Sends a FormData POST to WAITLIST_ENDPOINT (e.g. Formspree). Without an endpoint it
 * falls back to a pre-filled email so no sign-up is silently lost.
 */
const WaitlistForm = ({ compact = false, dark = false, ambassador = false, route = '', role: roleProp = 'send', id }) => {
  const [college, setCollege] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [city, setCity] = useState('Chennai');
  const [role, setRole] = useState(roleProp);
  const [status, setStatus] = useState('idle'); // idle | sending | done | mail | error
  const [touched, setTouched] = useState(false);

  useEffect(() => setRole(roleProp), [roleProp]);
  useEffect(() => {
    if (ambassador) return;
    try { if (localStorage.getItem(KEY)) setStatus('done'); } catch { /* storage unavailable */ }
  }, [ambassador]);

  const valid = isContact(contact);
  const payload = {
    name: name.trim(),
    contact: contact.trim(),
    city: compact ? route.split(' → ')[0] : city,
    route,
    college: ambassador ? college.trim() : '',
    role: ambassador ? 'campus ambassador' : role,
    source: ambassador ? 'ambassador' : compact ? 'hero' : 'footer',
  };
  const subject = ambassador ? 'Campus ambassador application' : 'Join the DostXpress beta';
  const body = Object.entries(payload).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    if (!WAITLIST_ENDPOINT) { setStatus('mail'); return; }
    setStatus('sending');
    try {
      const fd = new FormData();
      Object.entries(payload).forEach(([k, v]) => fd.append(k, v));
      const res = await fetch(WAITLIST_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      if (!ambassador) { try { localStorage.setItem(KEY, '1'); } catch { /* ignore */ } }
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const ink = dark ? 'text-white' : 'text-ink';
  const soft = dark ? 'text-white/70' : 'text-ink-soft';
  const field = `h-12 w-full rounded-xl border-2 px-3.5 text-[16px] focus:outline-none ${dark
    ? 'border-white/20 bg-white/5 text-white placeholder:text-white/45 focus:border-auto-soft'
    : 'border-ink/15 bg-white text-ink placeholder:text-ink-soft/70 focus:border-brand'}`;

  if (status === 'done') {
    return (
      <div id={id} role="status" className={`rounded-2xl border-2 border-dashed p-5 ${dark ? 'border-white/25' : 'border-brand/30 bg-white'}`}>
        <p className={`font-display text-[22px] ${ink}`}>{ambassador ? 'Application received.' : 'You’re on the list.'}</p>
        <p className={`mt-1 text-[16px] ${soft}`}>{ambassador ? 'Thanks! Our team will get in touch with you soon.' : 'We’ll message you when the beta opens on your route. Tell a friend who travels!'}</p>
      </div>
    );
  }

  if (status === 'mail') {
    return (
      <div id={id} role="status" className={`rounded-2xl border-2 border-dashed p-5 ${dark ? 'border-white/25' : 'border-brand/30 bg-white'}`}>
        <p className={`font-display text-[22px] ${ink}`}>One last step.</p>
        <p className={`mt-1 text-[16px] ${soft}`}>
          {ambassador ? 'Send us your application by email. Your details are already filled in.' : 'Send us this email to confirm your spot. Your details are already filled in.'}
        </p>
        <div className="mt-4"><EmailOptions subject={subject} body={body} dark={dark} /></div>
        <button type="button" onClick={() => setStatus('idle')} className={`mt-3 text-[14px] underline underline-offset-2 ${soft}`}>Edit my details</button>
      </div>
    );
  }

  const err = touched && !valid;

  return (
    <form id={id} onSubmit={submit} noValidate className="w-full">
      {!compact && (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className={`mb-1 block text-[13px] font-bold uppercase tracking-[.06em] ${soft}`}>Your name</span>
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Priya" />
          </label>
          <label className="block">
            <span className={`mb-1 block text-[13px] font-bold uppercase tracking-[.06em] ${soft}`}>Your city</span>
            <select className={`${field} cursor-pointer appearance-none bg-[length:18px] bg-[right_14px_center] bg-no-repeat !pr-11`} style={{ backgroundImage: chevron(dark) }} value={city} onChange={(e) => setCity(e.target.value)}>
              {CITIES.map((c) => <option key={c} className="text-ink">{c}</option>)}
              <option className="text-ink">Somewhere else</option>
            </select>
          </label>
          {ambassador && (
            <label className="block sm:col-span-2">
              <span className={`mb-1 block text-[13px] font-bold uppercase tracking-[.06em] ${soft}`}>College</span>
              <input className={field} value={college} onChange={(e) => setCollege(e.target.value)} placeholder="Your college name" />
            </label>
          )}
        </div>
      )}

      {!compact && !ambassador && (
        <fieldset className="mt-3">
          <legend className={`mb-1.5 text-[13px] font-bold uppercase tracking-[.06em] ${soft}`}>I want to</legend>
          <div className="flex flex-wrap gap-2">
            {ROLES.map(([v, label]) => (
              <button
                key={v} type="button" aria-pressed={role === v} onClick={() => setRole(v)}
                className={`h-10 rounded-full border-2 px-4 text-[15px] font-semibold transition-colors ${role === v
                  ? 'border-auto bg-auto text-white'
                  : dark ? 'border-white/20 text-white hover:border-white/50' : 'border-ink/15 bg-white text-ink hover:border-brand/50'}`}
              >{label}</button>
            ))}
          </div>
        </fieldset>
      )}

      <div className={`flex flex-col gap-2 sm:flex-row ${compact ? '' : 'mt-3'}`}>
        <label className="block min-w-0 flex-1">
          <span className="sr-only">WhatsApp number or email</span>
          <input
            className={`${field} ${err ? '!border-[#D2421B]' : ''}`}
            value={contact} onChange={(e) => setContact(e.target.value)} onBlur={() => setTouched(true)}
            inputMode="email" autoComplete="email" placeholder="WhatsApp number or email"
            aria-invalid={err} aria-describedby={err ? `${id}-err` : undefined}
          />
        </label>
        <button type="submit" disabled={status === 'sending'} className="btn btn-auto shrink-0 text-[16px] disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : ambassador ? 'Apply' : 'Join the beta'} <Arrow />
        </button>
      </div>
      {err && <p id={`${id}-err`} className="hand mt-1.5 text-[17px] text-[#D2421B]">Add a 10-digit number or a valid email so we can reach you.</p>}
      {status === 'error' && <p className="mt-1.5 text-[15px] text-[#D2421B]">Something went wrong. Please try again, or email {CONTACT_EMAIL}.</p>}
      <p className={`mt-2 text-[13px] ${soft}`}>{ambassador ? 'We’ll only use this to contact you about the ambassador program.' : 'Free to join. We’ll only use this to invite you to the beta.'}</p>
    </form>
  );
};

export default WaitlistForm;
