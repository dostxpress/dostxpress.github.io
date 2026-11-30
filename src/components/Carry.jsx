import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Arrow } from './Doodles';
import WaitlistForm from './WaitlistForm';

const perks = [
  ['Earn on trips you already take', 'Carry small items on your usual route and get paid per delivery, plus cashback and referral rewards.'],
  ['You choose what to carry', 'See the item, the size and the route before you accept. Small things only, never anything prohibited.'],
  ['Verified once, travel anytime', 'Complete KYC one time, then pick up parcels whenever you’re heading out.'],
];

const Carry = () => {
  const [applying, setApplying] = useState(false);
  return (
  <section id="carry" className="band grain" aria-labelledby="carry-title">
    <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[.9fr_1.1fr]">
      {/* ticket picture */}
      <motion.div
        initial={{ opacity: 0, rotate: -8, y: 20 }}
        whileInView={{ opacity: 1, rotate: -4, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 60, damping: 14 }}
        className="relative mx-auto w-full max-w-[440px]"
        aria-hidden="true"
      >
        <div className="ticket bg-white shadow-[0_24px_50px_-24px_rgba(27,33,64,.6)]" style={{ '--notch': '18px' }}>
          <div className="flex items-center justify-between bg-ink px-7 py-3 text-[13px] font-bold uppercase tracking-[.1em] text-white">
            <span>Passenger ticket</span><span className="text-auto-soft">Night bus</span>
          </div>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-7 pt-6">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[.08em] text-ink-soft">From</p>
              <p className="font-display text-[clamp(22px,6.5vw,30px)] leading-none">Chennai</p>
            </div>
            <span className="text-brand"><Arrow /></span>
            <div className="text-right">
              <p className="text-[12px] font-bold uppercase tracking-[.08em] text-ink-soft">To</p>
              <p className="font-display text-[clamp(22px,6.5vw,30px)] leading-none">Bengaluru</p>
            </div>
          </div>
          <div className="mx-7 mt-5 grid grid-cols-3 border-y-2 border-dashed border-ink/20 py-3 text-[14px]">
            <div><p className="text-ink-soft">Seat</p><p className="font-bold">23</p></div>
            <div><p className="text-ink-soft">Bag</p><p className="font-bold">1 + parcel</p></div>
            <div><p className="text-ink-soft">Status</p><p className="font-bold text-brand">Earning</p></div>
          </div>
          <p className="hand px-7 pb-7 pt-4 text-[20px] text-ink">dropping Priya’s keys on the way home :)</p>
        </div>
        <div className="absolute -bottom-10 right-3 grid h-24 w-24 sm:h-28 sm:w-28 -rotate-12 place-items-center rounded-full border-[5px] border-double border-[#B23A1E] text-center text-[12px] font-bold uppercase leading-tight tracking-[.08em] text-[#B23A1E] mix-blend-multiply">
          Ticket<br />pays<br />for itself
        </div>
      </motion.div>

      <div>
        <p className="hand text-[20px] text-brand">for frequent travelers —</p>
        <h2 id="carry-title" className="mt-1 text-[clamp(32px,4.6vw,52px)]">Your bus ticket can pay for itself.</h2>
        <p className="mt-4 max-w-[32em] text-[18px] text-ink-soft">
          Going home for the weekend? Commuting between cities for work? Carry a small parcel on the way and earn while you travel.
        </p>
        <ul className="mt-8 space-y-5">
          {perks.map(([t, d]) => (
            <li key={t} className="flex gap-4">
              <span className="mt-1.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-auto text-[15px] font-bold text-white">✓</span>
              <div>
                <h3 className="font-display text-[21px]">{t}</h3>
                <p className="mt-0.5 text-[16px] text-ink-soft">{d}</p>
              </div>
            </li>
          ))}
        </ul>
        <a href="#waitlist" className="btn btn-ink mt-9">Join as a beta traveler <Arrow /></a>
      </div>
    </div>

    {/* campus ambassadors */}
    <div className="wrap mt-[clamp(64px,9vw,120px)]">
      <div className="kraft relative overflow-hidden rounded-[28px] px-6 py-10 sm:px-12 sm:py-14">
        <span className="absolute inset-y-0 right-[22%] hidden w-3 bg-twine/80 md:block" />
        <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="hand text-[20px] text-kraft-dark">campus ambassadors wanted</p>
            <h2 className="mt-1 text-[clamp(28px,3.8vw,44px)] text-ink">Be the DostXpress person on your campus.</h2>
            <p className="mt-3 max-w-[34em] text-[17px] text-ink/80">
              Help your hostel and classmates send things home, run the posters at your college, and earn rewards for every friend you bring.
            </p>
          </div>
          {!applying && (
            <div className="md:justify-self-end">
              <button type="button" onClick={() => setApplying(true)} aria-expanded={applying} aria-controls="ambassador-form" className="btn btn-auto text-[17px]">
                Apply as an ambassador <Arrow />
              </button>
            </div>
          )}
        </div>
        {applying && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative mt-8 max-w-[640px] rounded-[20px] bg-[#FFFDF6] p-5 shadow-[0_12px_30px_-16px_rgba(74,44,14,.6)] sm:p-7">
            <p className="font-display text-[22px] text-ink">Tell us about you</p>
            <p className="mb-4 text-[15px] text-ink-soft">Takes 30 seconds. We’ll reach out with the details.</p>
            <WaitlistForm ambassador id="ambassador-form" />
          </motion.div>
        )}
      </div>
    </div>
  </section>
  );
};

export default Carry;
