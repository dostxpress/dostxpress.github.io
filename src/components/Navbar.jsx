import React, { useEffect, useState } from 'react';

export const Logo = () => (
  <a href="#top" className="flex items-center" aria-label="DostXpress home">
    <img src={`${import.meta.env.BASE_URL}logo-horizontal.png`} alt="DostXpress" width="297" height="48" className="h-8 w-auto sm:h-10" />
  </a>
);

const links = [
  ['How it works', '#how'],
  ['Safety', '#trust'],
  ['Travel & earn', '#carry'],
  ['FAQ', '#faq'],
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? 'bg-paper/90 backdrop-blur-md border-b border-ink/10' : 'bg-transparent'}`}>
      <nav className="wrap flex h-[72px] items-center justify-between gap-4" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-8 font-semibold text-ink-soft md:flex">
          {links.map(([label, href]) => (
            <li key={href}><a href={href} className="hover:text-brand transition-colors">{label}</a></li>
          ))}
        </ul>
        <a href="#waitlist" className="btn btn-ink !min-h-[44px] whitespace-nowrap !px-4 text-[15px] sm:!px-5">Join the beta</a>
      </nav>
    </header>
  );
};

export default Navbar;
