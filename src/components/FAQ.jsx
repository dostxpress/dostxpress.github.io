import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'Is the app live yet?',
    a: 'Not yet. DostXpress is getting ready for its beta on Android and iOS. Join the waitlist with your WhatsApp number or email and we’ll invite you as soon as it opens. Follow @dostxpress on Instagram for launch updates.',
  },
  {
    q: 'What is DostXpress?',
    a: 'DostXpress is a peer-to-peer intercity delivery app. It connects people who need to send small items with verified travelers who are already going to that city.',
  },
  {
    q: 'How does it work?',
    a: 'Post your item with the pickup city, destination and timing. A verified traveler on the same route accepts it, you chat in the app, and you can track the parcel live. It is handed over only when the receiver shares the delivery OTP.',
  },
  {
    q: 'Are my things safe?',
    a: 'Every user goes through KYC verification. Handovers are confirmed with an OTP, parcels are tracked live, and senders and travelers rate each other after every delivery.',
  },
  {
    q: 'How much does it cost?',
    a: 'You pay a small delivery fee based on distance and the type of item. You see the exact fee before you confirm.',
  },
  {
    q: 'What can I send — and what can’t I?',
    a: 'Small personal items like keys, chargers, ID cards, documents, books and small gifts. Illegal goods, hazardous materials and other prohibited items are never allowed, and travelers can always decline a parcel.',
  },
  {
    q: 'How do I earn as a traveler?',
    a: 'Verify your identity once, add your trip, and accept parcels on your route. You earn for each completed delivery, plus cashback and referral rewards.',
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="band bg-paper-2" aria-labelledby="faq-title">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="hand text-[20px] text-brand">good questions —</p>
          <h2 id="faq-title" className="mt-1 text-[clamp(32px,4.6vw,52px)]">Things people ask us.</h2>
          <p className="mt-4 max-w-[24em] text-ink-soft">
            Still wondering about something? Write to us. A real person replies.
          </p>
        </div>

        <ul className="divide-y-2 divide-dashed divide-ink/15 border-y-2 border-dashed border-ink/15">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <li key={q}>
                <h3>
                  <button
                    id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-[21px] text-ink hover:text-brand sm:text-[23px]"
                  >
                    {q}
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink text-[20px] leading-none transition-transform ${isOpen ? 'rotate-45 bg-auto text-white border-auto' : 'bg-white'}`}>+</span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[40em] pb-6 text-[17px] text-ink-soft">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FAQ;
