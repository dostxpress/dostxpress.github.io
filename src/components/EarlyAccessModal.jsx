import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2 } from 'lucide-react';
import { EarlyAccessContext } from '../hooks/useEarlyAccess';

// sessionStorage (not localStorage) so the "don't nag" behavior is scoped to
// the current browsing session, per the request, and resets on a new visit.
const SEEN_KEY = 'dx_early_access_seen';
const SUBMITTED_KEY = 'dx_early_access_submitted';
const AUTO_OPEN_DELAY_MS = 10000;

const EarlyAccessForm = ({ onSubmitted }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [interests, setInterests] = useState({ sender: false, traveler: false });

    const toggleInterest = (key) => {
        setInterests((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmitted();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="ea-name" className="block text-sm font-semibold text-text-main mb-1.5">
                    Full Name
                </label>
                <input
                    id="ea-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-text-main placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                />
            </div>

            <div>
                <label htmlFor="ea-email" className="block text-sm font-semibold text-text-main mb-1.5">
                    Email Address
                </label>
                <input
                    id="ea-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-text-main placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                />
            </div>

            <div>
                <span className="block text-sm font-semibold text-text-main mb-2">I'm interested in (optional)</span>
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={() => toggleInterest('sender')}
                        aria-pressed={interests.sender}
                        className={`flex-1 px-4 py-2.5 rounded-xl border-2 font-medium text-sm transition-colors ${interests.sender ? 'border-primary bg-primary-light text-primary' : 'border-gray-200 text-text-muted hover:border-gray-300'
                            }`}
                    >
                        Sending parcels
                    </button>
                    <button
                        type="button"
                        onClick={() => toggleInterest('traveler')}
                        aria-pressed={interests.traveler}
                        className={`flex-1 px-4 py-2.5 rounded-xl border-2 font-medium text-sm transition-colors ${interests.traveler ? 'border-secondary-dark bg-secondary-light text-secondary-dark' : 'border-gray-200 text-text-muted hover:border-gray-300'
                            }`}
                    >
                        Becoming a traveler
                    </button>
                </div>
            </div>

            <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white py-3.5 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:scale-[1.02] active:scale-95 mt-2"
            >
                Claim My 70% Offer
            </button>
        </form>
    );
};

const EarlyAccessSuccess = () => (
    <div className="text-center py-2">
        <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={32} className="text-primary" />
        </div>
        <h3 className="text-2xl font-lexend font-bold text-text-main mb-2">You're on the list.</h3>
        <p className="text-text-muted leading-relaxed">
            Thanks for joining DostXpress Early Access. We'll be in touch when we're ready for you.
        </p>
    </div>
);

const EarlyAccessDialog = ({ isOpen, onClose, submitted, onSubmitted }) => {
    // Lock body scroll and allow ESC to close while open.
    useEffect(() => {
        if (!isOpen) return undefined;

        document.body.style.overflow = 'hidden';
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
                        onClick={onClose}
                        aria-hidden="true"
                    />

                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="early-access-heading"
                        initial={{ opacity: 0, y: 16, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.98 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col"
                    >
                        {/* Close button lives in the non-scrolling frame (a sibling
                            of the scrollable content below), so it stays reachable
                            even when the modal's content scrolls on short viewports. */}
                        <button
                            onClick={onClose}
                            aria-label="Close"
                            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-text-main flex items-center justify-center shadow-sm transition-colors"
                        >
                            <X size={18} />
                        </button>

                        <div className="overflow-y-auto rounded-[2rem]">
                            <div className="bg-gradient-to-br from-primary to-primary-dark px-6 sm:px-8 pt-10 pb-8 text-white text-center">
                                <div className="text-xs font-bold tracking-widest text-white/70 mb-3">EARLY ACCESS</div>
                                <h2 id="early-access-heading" className="text-2xl sm:text-3xl font-lexend font-bold mb-3 tracking-tight">
                                    Join DostXpress Early Access
                                </h2>
                                <p className="text-white/80 text-sm leading-relaxed mb-5">
                                    Be among the first to experience a faster, more affordable way to send parcels with people already going your way.
                                </p>
                                <div className="inline-flex items-baseline gap-1.5 bg-secondary text-ink px-5 py-2 rounded-full font-bold shadow-sm">
                                    <span className="text-sm">Get</span>
                                    <span className="text-xl">70% Off</span>
                                </div>
                            </div>

                            <div className="px-6 sm:px-8 py-8">
                                {submitted ? <EarlyAccessSuccess /> : <EarlyAccessForm onSubmitted={onSubmitted} />}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export const EarlyAccessProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const openModal = useCallback(() => {
        if (sessionStorage.getItem(SUBMITTED_KEY) === '1') return;
        sessionStorage.setItem(SEEN_KEY, '1');
        setIsOpen(true);
    }, []);

    const closeModal = useCallback(() => setIsOpen(false), []);

    const handleSubmitted = useCallback(() => {
        sessionStorage.setItem(SUBMITTED_KEY, '1');
        setSubmitted(true);
    }, []);

    // Auto-open once, 10s after landing, unless the visitor already opened
    // (via the CTA) or already submitted the form this session.
    useEffect(() => {
        const timer = setTimeout(() => {
            if (sessionStorage.getItem(SEEN_KEY) !== '1' && sessionStorage.getItem(SUBMITTED_KEY) !== '1') {
                openModal();
            }
        }, AUTO_OPEN_DELAY_MS);
        return () => clearTimeout(timer);
    }, [openModal]);

    return (
        <EarlyAccessContext.Provider value={{ openModal, closeModal }}>
            {children}
            <EarlyAccessDialog isOpen={isOpen} onClose={closeModal} submitted={submitted} onSubmitted={handleSubmitted} />
        </EarlyAccessContext.Provider>
    );
};
