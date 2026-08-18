import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
// dostlogo.png is the untouched source export (large transparent canvas);
// dostlogo-header.png is a pixel-cropped copy (content bounds + small safety
// margin) generated from it, used here so the header shows the artwork at a
// useful size instead of mostly blank space.
import dostLogoHeader from '../assets/dostlogo-header.png';

const navLinks = [
    { label: 'For Senders & Travelers', href: '#for-you' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Trust & Safety', href: '#trust-safety' },
    { label: 'About Us', href: '#about' },
    { label: 'FAQ', href: '#faq' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Lock body scroll while the mobile drawer is open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    return (
        <>
            <nav
                className={`fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl bg-white/80 backdrop-blur-md border border-gray-200/60 rounded-2xl px-5 sm:px-8 py-1.5 flex items-center justify-between z-50 transition-shadow ${scrolled ? 'shadow-lg' : 'shadow-sm'}`}
            >
                {/* Logo */}
                <a href="#top" className="flex items-center h-8 sm:h-9 shrink-0" aria-label="DostXpress home">
                    <img src={dostLogoHeader} alt="DostXpress" className="h-full w-auto object-contain" />
                </a>

                {/* Links */}
                <div className="hidden lg:flex items-center gap-6 text-text-main font-medium text-[15px]">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className="hover:text-primary transition-colors">
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden lg:flex items-center shrink-0">
                    <a
                        href="#for-you"
                        className="bg-primary hover:bg-primary-dark text-white px-5 py-1.5 rounded-full font-medium transition-all hover:shadow-lg"
                    >
                        Contact Us
                    </a>
                </div>

                {/* Mobile menu toggle */}
                <button
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((v) => !v)}
                    className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full text-primary hover:bg-primary-light transition-colors"
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile drawer */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMenuOpen(false)}
                            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: -12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.2 }}
                            className="fixed top-[calc(50px+1rem)] sm:top-[calc(50px+1.5rem)] left-1/2 -translate-x-1/2 w-[92%] max-w-6xl bg-white rounded-3xl shadow-2xl border border-gray-200/60 z-50 lg:hidden overflow-hidden"
                        >
                            <div className="flex flex-col p-4">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="px-4 py-3 rounded-xl font-medium text-text-main hover:bg-primary-light hover:text-primary transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                ))}
                                <div className="flex flex-col gap-3 mt-3 pt-3 border-t border-gray-100">
                                    <a
                                        href="#for-you"
                                        onClick={() => setMenuOpen(false)}
                                        className="text-center bg-primary text-white px-5 py-3 rounded-full font-medium hover:bg-primary-dark transition-colors"
                                    >
                                        Contact Us
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
