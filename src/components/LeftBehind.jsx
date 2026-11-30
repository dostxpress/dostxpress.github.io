import React from 'react';
import { motion } from 'framer-motion';
import { Keys, Charger, IdCard, Documents, Books, Gift } from './Doodles';

const things = [
  { Icon: Keys, name: 'House keys', note: 'Locked out, 300 km away.', tone: 'kraft' },
  { Icon: Charger, name: 'Phone charger', note: 'At 4% and counting.', tone: 'paper' },
  { Icon: IdCard, name: 'College ID card', note: 'No ID, no exam hall.', tone: 'auto' },
  { Icon: Documents, name: 'Documents', note: 'Originals needed by tomorrow.', tone: 'paper' },
  { Icon: Books, name: 'Books & notes', note: 'Left on the bed. Exam on Monday.', tone: 'kraft' },
  { Icon: Gift, name: 'Small gifts', note: 'Rakhi, birthdays, surprises.', tone: 'paper' },
];

const tones = {
  kraft: 'kraft text-kraft-dark',
  paper: 'bg-[#FFFDF6] text-brand',
  auto: 'bg-auto-tint text-[#B24D08]',
};

const tilt = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-1', '-rotate-2'];

const LeftBehind = () => (
  <section className="band bg-paper-2" aria-labelledby="left-title">
    <div className="wrap">
      <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
        <div>
          <p className="hand text-[20px] text-brand">it happens to everyone —</p>
          <h2 id="left-title" className="mt-1 text-[clamp(32px,4.6vw,52px)]">The small things we leave behind.</h2>
        </div>
        <p className="max-w-[26em] text-ink-soft">
          Too small for a courier, too urgent to wait. These are exactly the things a traveler on your route can drop off.
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3">
        {things.map(({ Icon, name, note, tone }, i) => (
          <motion.li
            key={name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: (i % 3) * 0.08 }}
            className={`${tilt[i]} transition-transform duration-300 hover:rotate-0 hover:-translate-y-1`}
          >
            {/* luggage tag */}
            <div className={`relative h-full rounded-[18px] p-5 pt-9 shadow-[0_10px_24px_-12px_rgba(74,44,14,.45)] sm:p-7 sm:pt-10 ${tones[tone]}`}>
              <span className="absolute left-1/2 top-3.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-paper-2 ring-[3px] ring-black/10" />
              <span className="absolute -top-6 left-1/2 h-8 w-[2px] -translate-x-1/2 bg-kraft-dark/40" />
              <div className="h-14 w-14 sm:h-16 sm:w-16"><Icon /></div>
              <h3 className="mt-4 font-display text-[21px] text-ink sm:text-[24px]">{name}</h3>
              <p className="hand mt-1 text-[17px] leading-snug text-ink/75 sm:text-[19px]">{note}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

export default LeftBehind;
