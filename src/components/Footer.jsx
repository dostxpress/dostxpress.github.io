import React from 'react';
import WaitlistForm from './WaitlistForm';
import { Logo } from './Navbar';
import { CONTACT_EMAIL } from '../config';

const Footer = () => (
  <footer id="waitlist" className="relative overflow-hidden bg-ink text-white">
    {/* route across the band */}
    <svg className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full overflow-hidden opacity-60" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-20 120 C 220 20, 420 150, 640 80 S 1000 10, 1220 60" fill="none" stroke="#F77114" strokeWidth="3" className="route-dash" />
    </svg>

    <div className="wrap relative pb-10 pt-[clamp(72px,10vw,128px)]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="hand text-[21px] text-auto-soft">launching soon —</p>
          <h2 className="mt-1 text-[clamp(36px,5.6vw,64px)]">Be one of the first dosts on the road.</h2>
          <p className="mt-5 max-w-[30em] text-[18px] text-white/75">
            DostXpress is getting ready for beta. Join the waitlist to send your first parcel, or to earn on trips you already take,
            as soon as your route opens.
          </p>
        </div>
        <div className="rounded-[22px] bg-white/[.06] p-5 ring-1 ring-white/15 sm:p-7">
          <WaitlistForm dark id="waitlist-form" />
        </div>
      </div>

      <div className="mt-20 flex flex-col gap-6 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
        <span className="inline-flex rounded-2xl bg-white px-4 py-3"><Logo /></span>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-white/70">
            <li><a href="#how" className="hover:text-white">How it works</a></li>
            <li><a href="#trust" className="hover:text-white">Safety</a></li>
            <li><a href="#carry" className="hover:text-white">Travel & earn</a></li>
            <li><a href="#" className="hover:text-white">Privacy policy</a></li>
            <li><a href="#" className="hover:text-white">Terms</a></li>
            <li><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">{CONTACT_EMAIL}</a></li>
          </ul>
        </nav>
      </div>
      <p className="mt-8 text-[14px] text-white/45">© {new Date().getFullYear()} DostXpress. Real people. Real deliveries.</p>
    </div>
  </footer>
);

export default Footer;
