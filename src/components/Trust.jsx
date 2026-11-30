import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Route, Chat } from './Doodles';

const points = [
  { Icon: Shield, title: 'KYC-verified people', text: 'Every sender and traveler verifies their identity before they can use DostXpress.' },
  { Icon: Lock, title: 'OTP handover', text: 'The parcel changes hands only when the receiver shares the one-time code.' },
  { Icon: Route, title: 'Live tracking', text: 'Watch the parcel move between cities, from pickup to doorstep.' },
  { Icon: Chat, title: 'Chat & ratings', text: 'Talk to your traveler in the app, and rate each other after every delivery.' },
];

/* a drawn phone showing the OTP handover */
const Phone = () => (
  <div className="relative mx-auto w-full max-w-[300px]" aria-hidden="true">
    <div className="rotate-3 rounded-[42px] border-[10px] border-ink bg-paper p-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)]">
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-ink/20" />
      <p className="text-[12px] font-bold uppercase tracking-[.08em] text-ink-soft">Delivery to Chennai</p>
      <p className="mt-1 font-display text-[22px] leading-tight text-ink">Your charger has arrived</p>

      <div className="mt-4 rounded-2xl bg-white p-3">
        <svg viewBox="0 0 240 90" className="h-auto w-full">
          <path d="M20 70 C 70 70, 60 25, 120 35 S 190 20, 220 22" fill="none" stroke="#0D3B8E" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
          <circle cx="20" cy="70" r="7" fill="#0D3B8E" />
          <circle cx="220" cy="22" r="9" fill="#F77114" stroke="#1B2140" strokeWidth="3" />
        </svg>
        <div className="flex justify-between text-[12px] font-semibold text-ink-soft"><span>Vellore</span><span>Chennai</span></div>
      </div>

      <p className="mt-4 text-[13px] font-semibold text-ink-soft">Share this code with your traveler</p>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {['4', '8', '2', '7'].map((d, i) => (
          <span key={i} className="grid h-12 place-items-center rounded-xl border-2 border-ink bg-white font-display text-[24px] text-ink">{d}</span>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-white p-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-auto font-bold text-white">R</span>
        <div className="leading-tight">
          <p className="text-[13px] font-bold text-ink">Your traveler</p>
          <p className="text-[12px] text-ink-soft">KYC verified</p>
        </div>
        <span className="ml-auto text-[18px] text-brand">✓</span>
      </div>
    </div>
    <p className="hand absolute -left-3 -bottom-6 -rotate-6 text-[19px] text-auto-soft sm:-left-10">sample screen ↑</p>
  </div>
);

const Trust = () => (
  <section id="trust" className="band bg-brand text-white" aria-labelledby="trust-title">
    <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
      <div>
        <p className="hand text-[20px] text-auto-soft">safety first, always —</p>
        <h2 id="trust-title" className="mt-1 text-[clamp(32px,4.6vw,52px)]">Built for the parent who worries.</h2>
        <p className="mt-4 max-w-[34em] text-[18px] text-white/80">
          Handing your things to someone you haven’t met should feel safe. So every step has a check.
        </p>

        <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {points.map(({ Icon, title, text }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-4"
            >
              <span className="h-12 w-12 shrink-0 text-auto-soft"><Icon /></span>
              <div>
                <h3 className="font-display text-[22px]">{title}</h3>
                <p className="mt-1 text-[16px] text-white/75">{text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
      <Phone />
    </div>
  </section>
);

export default Trust;
