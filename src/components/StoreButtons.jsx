import React from 'react';
import { PLAY_STORE_URL, APP_STORE_URL } from '../config';

const StoreButtons = ({ light = false }) => {
  const cls = light
    ? 'bg-white text-ink shadow-[0_4px_0_rgba(0,0,0,.35)] hover:bg-paper'
    : 'bg-ink text-white shadow-[0_4px_0_#000] hover:bg-[#0f1430]';
  return (
    <div className="flex flex-wrap gap-3">
      <a href={PLAY_STORE_URL} className={`btn !rounded-2xl !px-5 min-h-[56px] ${cls}`} aria-label="Get it on Google Play">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M4 2.8 L13.6 12 L4 21.2 C3.6 21 3.3 20.5 3.3 19.9 V4.1 C3.3 3.5 3.6 3 4 2.8 Z" fill="#00D3FF" />
          <path d="M16.9 8.8 L13.6 12 L4 2.8 C4.3 2.6 4.8 2.6 5.2 2.8 Z" fill="#00F076" />
          <path d="M16.9 15.2 L5.2 21.2 C4.8 21.4 4.3 21.4 4 21.2 L13.6 12 Z" fill="#FF3A44" />
          <path d="M20.2 10.6 C21.2 11.2 21.2 12.8 20.2 13.4 L16.9 15.2 L13.6 12 L16.9 8.8 Z" fill="#FFD400" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[11px] font-medium opacity-75">Get it on</span>
          <span className="block text-[17px]">Google Play</span>
        </span>
      </a>
      <a href={APP_STORE_URL} className={`btn !rounded-2xl !px-5 min-h-[56px] ${cls}`} aria-label="Download on the App Store">
        <svg viewBox="0 0 384 512" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[11px] font-medium opacity-75">Download on the</span>
          <span className="block text-[17px]">App Store</span>
        </span>
      </a>
    </div>
  );
};

export default StoreButtons;
