import React from 'react';
import { motion } from 'framer-motion';
import { Pin, Bus, Lock } from './Doodles';

const stops = [
  {
    stop: 'Stop 1', title: 'Post your item', Icon: Pin,
    text: 'Tell us what it is, where it’s going and by when. You see the fee before you confirm.',
    scribble: 'takes a minute',
  },
  {
    stop: 'Stop 2', title: 'Match with a traveler', Icon: Bus,
    text: 'A KYC-verified traveler already heading that way picks it up. Chat with them in the app.',
    scribble: 'same route, same day',
  },
  {
    stop: 'Destination', title: 'Hand over with an OTP', Icon: Lock,
    text: 'Track it live. The parcel is released only when the receiver shares the delivery OTP.',
    scribble: 'then rate your dost',
  },
];

const HowItWorks = () => (
  <section id="how" className="band relative overflow-hidden" aria-labelledby="how-title">
    <div className="wrap">
      <div className="max-w-[40em]">
        <p className="hand text-[20px] text-brand">how it works</p>
        <h2 id="how-title" className="mt-1 text-[clamp(32px,4.6vw,52px)]">Three stops from “oh no” to “got it”.</h2>
      </div>

      <div className="relative mt-14">
        {/* dashed route behind the tickets (desktop) */}
        <svg className="pointer-events-none absolute left-0 top-1/2 hidden h-24 w-full -translate-y-1/2 lg:block" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true">
          <motion.path
            d="M0 50 C 200 0, 300 100, 600 50 S 1000 0, 1200 50"
            fill="none" stroke="#0D3B8E" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
        </svg>

        <ol className="relative grid gap-6 lg:grid-cols-3 lg:gap-8">
          {stops.map(({ stop, title, Icon, text, scribble }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.15 }}
              className="ticket flex bg-white shadow-[0_14px_30px_-18px_rgba(27,33,64,.55)]"
            >
              {/* stub */}
              <div className={`flex w-[78px] shrink-0 flex-col items-center justify-between border-r-2 border-dashed border-ink/20 py-6 ${i === 2 ? 'bg-auto text-white' : 'bg-brand text-white'}`}>
                <span className="h-9 w-9"><Icon /></span>
                <span className="font-bold uppercase [writing-mode:vertical-rl] rotate-180 text-[13px] tracking-[.12em]">{stop}</span>
              </div>
              <div className="flex-1 p-6 pl-7 pr-8">
                <h3 className="font-display text-[25px] text-ink">{title}</h3>
                <p className="mt-2 text-[16px] text-ink-soft">{text}</p>
                <p className="hand mt-3 text-[18px] text-brand">↳ {scribble}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default HowItWorks;
