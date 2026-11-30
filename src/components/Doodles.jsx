import React from 'react';

// Hand-drawn style line icons. They inherit colour from `currentColor`.
const base = {
  width: '100%', height: '100%', viewBox: '0 0 64 64', fill: 'none',
  stroke: 'currentColor', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const Keys = () => (
  <svg {...base}>
    <circle cx="21" cy="22" r="11" />
    <circle cx="21" cy="22" r="3.5" />
    <path d="M29 30 L51 52.5" />
    <path d="M44.5 45.8 L49.2 41.4 M48.6 50 L53 45.9" />
    <path d="M12.5 33 C9 40 11 47 17 50" strokeDasharray="1 5" />
  </svg>
);

export const Charger = () => (
  <svg {...base}>
    <rect x="17" y="11" width="22" height="17" rx="4.5" />
    <path d="M23 11 V4.5 M33 11 V4.5" />
    <path d="M28 28 C28.5 39 45 34 45 46 C45 55 33 58 21 55.5" />
    <path d="M49 12 l3 -3 M51 18 h4 M45 8 V4" />
  </svg>
);

export const IdCard = () => (
  <svg {...base}>
    <rect x="7.5" y="17" width="49" height="34" rx="5.5" />
    <path d="M27 17 V10.5 h10 V17" />
    <circle cx="21" cy="31" r="5" />
    <path d="M13.5 44.5 C16 38.5 26 38.5 28.5 44.5" />
    <path d="M35 29 H50 M35 36 H47 M35 43 H44" />
  </svg>
);

export const Documents = () => (
  <svg {...base}>
    <path d="M15 7.5 H39 L50 18.5 V56.5 H15 Z" />
    <path d="M39 7.5 V18.5 H50" />
    <path d="M21 24 H38 M21 31 H43 M21 38 H35" />
    <circle cx="39" cy="47" r="5.2" />
    <path d="M36.5 51.5 L35 57.5 M41.5 51.5 L43 57.5" />
  </svg>
);

export const Books = () => (
  <svg {...base}>
    <rect x="8.5" y="40" width="47" height="12" rx="2.5" />
    <path d="M14 40 V52" />
    <path d="M13 40 L15.5 27 L52 31.5 L50 40" />
    <path d="M20 28 L18.5 40" />
    <path d="M17 26.5 C22 14 34 10.5 45 14 L40 29.5" />
    <path d="M24 46 H48" strokeDasharray="1 4" />
  </svg>
);

export const Gift = () => (
  <svg {...base}>
    <rect x="12" y="29" width="40" height="26" rx="2.5" />
    <rect x="9" y="21" width="46" height="9" rx="2.5" />
    <path d="M32 21 V55" />
    <path d="M32 21 C26 9 14 12 20 20.5 C23 23 29 21.5 32 21" />
    <path d="M32 21 C38 9 50 12 44 20.5 C41 23 35 21.5 32 21" />
  </svg>
);

export const Pin = (p) => (
  <svg {...base} strokeWidth={2.4} {...p}>
    <path d="M32 58 C32 58 13 38 13 25 a19 19 0 0 1 38 0 C51 38 32 58 32 58 Z" fill="currentColor" fillOpacity=".12" />
    <circle cx="32" cy="25" r="6.5" />
  </svg>
);

export const Bus = () => (
  <svg {...base}>
    <rect x="9" y="10" width="46" height="38" rx="7" />
    <path d="M9 30 H55 M15 10 V30 M49 10 V30" />
    <path d="M16 39 h5 M43 39 h5" />
    <circle cx="19" cy="52.5" r="4" /><circle cx="45" cy="52.5" r="4" />
    <path d="M24 5 H40" />
  </svg>
);

export const Shield = () => (
  <svg {...base}>
    <path d="M32 6 L52 13 V30 C52 44 43 53 32 58 C21 53 12 44 12 30 V13 Z" />
    <path d="M23 31 L29.5 37.5 L42 24" />
  </svg>
);

export const Lock = () => (
  <svg {...base}>
    <rect x="13" y="28" width="38" height="28" rx="5" />
    <path d="M20 28 V20 a12 12 0 0 1 24 0 V28" />
    <path d="M32 39 V45" /><circle cx="32" cy="38" r="3" />
  </svg>
);

export const Route = () => (
  <svg {...base}>
    <circle cx="14" cy="50" r="5" /><circle cx="50" cy="14" r="5" />
    <path d="M18 46 C30 46 22 30 32 28 C42 26 38 18 46 17" strokeDasharray="1 5" />
  </svg>
);

export const Chat = () => (
  <svg {...base}>
    <path d="M10 14 H54 V42 H30 L18 52 V42 H10 Z" />
    <path d="M19 25 H45 M19 32 H37" />
  </svg>
);

export const Star = () => (
  <svg {...base}>
    <path d="M32 7 L39.5 23 L57 25 L44 37 L47.5 55 L32 46 L16.5 55 L20 37 L7 25 L24.5 23 Z" />
  </svg>
);

export const Instagram = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

export const Arrow = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 12 H19 M13 6 L19 12 L13 18" />
  </svg>
);
