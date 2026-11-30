import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CITIES } from '../config';
import WaitlistForm from './WaitlistForm';
import { Arrow } from './Doodles';

const ITEMS = ['Keys', 'Charger', 'ID card', 'Documents', 'Books', 'Small gift'];
const WHEN = ['Today', 'Tomorrow', 'This weekend', 'Every week'];

/* ---------- the parcel illustration ---------- */
const ParcelArt = ({ from, to, item, mode }) => (
  <div className="hero-art select-none" aria-hidden="true">
    {/* route */}
    <svg viewBox="0 0 560 515" className="absolute inset-0 h-full w-full overflow-hidden">
      <path d="M58 455 C 120 330, 40 250, 170 215 S 330 250, 380 140 S 470 40, 505 52"
        fill="none" stroke="#0D3B8E" strokeWidth="5" className="route-dash" />
    </svg>

    {/* city pins */}
    <div className="absolute left-[2%] bottom-[2%] flex items-end gap-1.5" style={{ fontSize: '4.2cqw' }}>
      <span className="grid h-[2.2em] w-[2.2em] place-items-center rounded-full bg-brand text-white shadow-lg">
        <span className="h-[.55em] w-[.55em] rounded-full bg-auto-soft" />
      </span>
      <span className="hand -mb-1 font-bold text-brand leading-none">{from}</span>
    </div>
    <div className="absolute right-[1%] top-[0%] flex flex-row-reverse items-start gap-1.5" style={{ fontSize: '4.2cqw' }}>
      <span className="grid h-[2.2em] w-[2.2em] place-items-center rounded-full bg-auto text-white shadow-lg ring-4 ring-paper">
        <span className="h-[.55em] w-[.55em] rounded-full bg-white" />
      </span>
      <span className="hand mt-1 font-bold text-ink leading-none">{to}</span>
    </div>

    {/* parcel */}
    <motion.div
      initial={{ y: 30, opacity: 0, rotate: -9 }}
      animate={{ y: 0, opacity: 1, rotate: -5 }}
      transition={{ type: 'spring', stiffness: 70, damping: 14 }}
      className="kraft absolute left-[17%] top-[25%] h-[44%] w-[62%] rounded-[2.2cqw] shadow-[0_3cqw_5cqw_-1cqw_rgba(74,44,14,.45),inset_0_-1.2cqw_0_rgba(0,0,0,.12)]"
    >
      {/* twine */}
      <span className="absolute inset-y-0 left-[30%] w-[1.3cqw] bg-twine shadow-[0_0_0_1px_rgba(122,78,36,.25)]" />
      <span className="absolute inset-x-0 top-[38%] h-[1.3cqw] bg-twine shadow-[0_0_0_1px_rgba(122,78,36,.25)]" />

      {/* label */}
      <motion.div
        key={from + to + item}
        initial={{ rotate: 0, scale: .96 }}
        animate={{ rotate: 4, scale: 1 }}
        className="absolute right-[5%] top-[9%] w-[54%] rounded-[1.4cqw] bg-[#FFFDF6] p-[3cqw] shadow-[0_1cqw_2cqw_rgba(0,0,0,.18)]"
        style={{ fontSize: '2.4cqw' }}
      >
        <div className="flex items-baseline justify-between border-b border-dashed border-ink/25 pb-[1.2cqw]">
          <span className="font-bold uppercase text-ink-soft" style={{ letterSpacing: '.06em' }}>From</span>
          <span className="hand text-brand" style={{ fontSize: '3.6cqw' }}>{from}</span>
        </div>
        <div className="flex items-baseline justify-between border-b border-dashed border-ink/25 py-[1.2cqw]">
          <span className="font-bold uppercase text-ink-soft" style={{ letterSpacing: '.06em' }}>To</span>
          <span className="hand text-brand" style={{ fontSize: '3.6cqw' }}>{to}</span>
        </div>
        <div className="hand pt-[1.2cqw] text-ink leading-tight" style={{ fontSize: '3.2cqw' }}>
          {mode === 'send' ? <>1 × {item.toLowerCase()}. Handle with love!</> : <>Seat 14 · room for 1 small parcel</>}
        </div>
      </motion.div>
    </motion.div>

    {/* rubber stamp */}
    <motion.div
      key={mode + from + to}
      initial={{ scale: 1.8, opacity: 0, rotate: -30 }}
      animate={{ scale: 1, opacity: .92, rotate: -14 }}
      transition={{ delay: .35, type: 'spring', stiffness: 380, damping: 16 }}
      className="absolute left-[30%] top-[63%] grid h-[23cqw] w-[23cqw] place-items-center rounded-full border-[.9cqw] border-double border-brand text-center text-brand mix-blend-multiply"
    >
      <div className="font-bold uppercase leading-tight" style={{ fontSize: '2.5cqw', letterSpacing: '.08em' }}>
        {mode === 'send' ? <>OTP<br />verified</> : <>Verified<br />traveler</>}
        <div className="hand normal-case tracking-normal" style={{ fontSize: '3cqw' }}>DostXpress</div>
      </div>
    </motion.div>

    {/* bus ticket */}
    <motion.div
      initial={{ x: 30, opacity: 0, rotate: 14 }}
      animate={{ x: 0, opacity: 1, rotate: 7 }}
      transition={{ delay: .2, type: 'spring', stiffness: 70, damping: 14 }}
      className="ticket absolute bottom-[5%] right-[3%] w-[44%] bg-[#FFFDF6] shadow-[0_2cqw_4cqw_-1cqw_rgba(0,0,0,.3)]"
      style={{ fontSize: '2.4cqw', '--notch': '2.2cqw' }}
    >
      <div className="bg-auto px-[3.5cqw] py-[1.4cqw] font-bold uppercase text-white" style={{ letterSpacing: '.08em' }}>
        Intercity · Sleeper
      </div>
      <div className="px-[3.5cqw] py-[2cqw]">
        <div className="font-display text-ink leading-none" style={{ fontSize: '4cqw' }}>
          {from.slice(0, 3).toUpperCase()} <span className="text-brand">→</span> {to.slice(0, 3).toUpperCase()}
        </div>
        <div className="mt-[1.2cqw] border-t border-dashed border-ink/30 pt-[1.2cqw] hand text-ink-soft" style={{ fontSize: '3cqw' }}>
          + carrying a dost&apos;s parcel
        </div>
      </div>
    </motion.div>

    {/* margin note */}
    <div className="hand absolute left-[3%] top-[8%] -rotate-6 text-ink-soft" style={{ fontSize: '3.4cqw' }}>
      no warehouse,<br />just a friend<br />going your way ↘
    </div>
  </div>
);

/* ---------- route picker ---------- */
const CitySelect = ({ label, value, onChange, id }) => (
  <label htmlFor={id} className="block min-w-0 flex-1">
    <span className="block text-[13px] font-bold uppercase tracking-[.06em] text-ink-soft">{label}</span>
    <select
      id={id} value={value} onChange={(e) => onChange(e.target.value)}
      className="mt-1 h-12 w-full cursor-pointer appearance-none rounded-xl border-2 border-ink/15 bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231B2140%22 stroke-width=%222.5%22 stroke-linecap=%22round%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_12px_center] bg-no-repeat pl-3 pr-8 font-display text-[17px] sm:text-[19px] text-ink hover:border-brand/50 focus:border-brand focus:outline-none"
    >
      {CITIES.map((c) => <option key={c}>{c}</option>)}
    </select>
  </label>
);

const Hero = () => {
  const [mode, setMode] = useState('send');
  const [from, setFrom] = useState('Vellore');
  const [to, setTo] = useState('Chennai');
  const [item, setItem] = useState('Charger');
  const [when, setWhen] = useState('This weekend');
  const [asked, setAsked] = useState(false);

  const same = from === to;
  const swap = () => { setFrom(to); setTo(from); setAsked(false); };

  return (
    <section id="top" className="grain relative overflow-hidden pt-[104px] pb-16 md:pt-[128px] md:pb-24">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-x-12 gap-y-8 lg:grid-cols-[1.02fr_1fr]">

        {/* headline */}
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="hand -rotate-2 text-[21px] text-brand">for every “amma, I forgot my charger” moment —</p>
          <h1 className="mt-3 text-[clamp(40px,6.2vw,72px)] leading-[1.02] text-ink">
            Someone’s already <span className="scribble">going your way.</span>
          </h1>
          <p className="mt-5 max-w-[34em] text-[18px] text-ink-soft">
            DostXpress matches you with verified travelers on your route, so keys, chargers, ID cards and documents
            reach another city faster than a courier, and for less.
          </p>
        </div>

        {/* art */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start lg:mt-6">
          <ParcelArt from={from} to={to} item={item} mode={mode} />
        </div>

        {/* route card */}
        <div className="lg:col-start-1 lg:row-start-2">
          <div className="rounded-[22px] border-2 border-ink bg-white p-4 shadow-[6px_6px_0_var(--color-ink)] sm:p-6">
            <div role="tablist" aria-label="What do you want to do?" className="grid grid-cols-2 gap-1 rounded-xl bg-paper-2 p-1">
              {[['send', 'Send something'], ['carry', 'Carry & earn']].map(([m, label]) => (
                <button
                  key={m} role="tab" aria-selected={mode === m}
                  onClick={() => { setMode(m); setAsked(false); }}
                  className={`h-11 rounded-[10px] text-[15px] font-bold transition-colors ${mode === m ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink'}`}
                >{label}</button>
              ))}
            </div>

            <div className="mt-4 flex items-end gap-2">
              <CitySelect id="from" label={mode === 'send' ? 'From' : 'Travelling from'} value={from} onChange={(v) => { setFrom(v); setAsked(false); }} />
              <button onClick={swap} aria-label="Swap cities" className="mb-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink/15 text-ink hover:border-brand hover:text-brand">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 4 L3 8 L7 12 M3 8 H17 M17 20 L21 16 L17 12 M21 16 H7" /></svg>
              </button>
              <CitySelect id="to" label="To" value={to} onChange={(v) => { setTo(v); setAsked(false); }} />
            </div>

            <fieldset className="mt-4">
              <legend className="text-[13px] font-bold uppercase tracking-[.06em] text-ink-soft">
                {mode === 'send' ? 'What are you sending?' : 'When are you travelling?'}
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {(mode === 'send' ? ITEMS : WHEN).map((opt) => {
                  const on = (mode === 'send' ? item : when) === opt;
                  return (
                    <button
                      key={opt} type="button" aria-pressed={on}
                      onClick={() => { (mode === 'send' ? setItem : setWhen)(opt); setAsked(false); }}
                      className={`h-10 rounded-full border-2 px-4 text-[15px] font-semibold transition-colors ${on ? 'border-brand bg-brand text-white' : 'border-ink/15 bg-white text-ink hover:border-brand/50'}`}
                    >{opt}</button>
                  );
                })}
              </div>
            </fieldset>

            {!asked || same ? (
              <button
                onClick={() => setAsked(true)} disabled={same}
                className="btn btn-auto mt-5 w-full text-[17px] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {mode === 'send' ? 'Join the beta for this route' : 'Join the beta as a traveler'} <Arrow />
              </button>
            ) : (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
                <p className="mb-2 text-[15px] text-ink-soft">
                  <span className="hand text-[18px] text-brand">{from} → {to}</span>{' '}
                  {mode === 'send'
                    ? 'We’re opening routes for beta. Leave your number and we’ll invite you first.'
                    : 'Leave your number and we’ll invite you to carry parcels on this route in the beta.'}
                </p>
                <WaitlistForm compact id="hero-waitlist" route={`${from} → ${to}`} role={mode} />
              </motion.div>
            )}

            <AnimatePresence>
              {same && (
                <motion.p key="same" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="hand mt-3 text-[17px] text-[#B23A1E]">
                  Pick two different cities — that one’s a walk, not a trip!
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-ink-soft">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 font-semibold text-ink ring-2 ring-ink/10">
              <span className="h-2 w-2 animate-pulse rounded-full bg-auto" /> Beta coming soon
            </span>
            <span className="hand -rotate-2 text-[19px] text-ink">Android &amp; iOS — <span className="scribble">join early, ride first</span></span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
