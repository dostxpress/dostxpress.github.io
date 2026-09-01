import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCheck, PackagePlus, PackageCheck, Plane, Wallet } from 'lucide-react';

const flows = {
    sender: {
        label: 'For Senders',
        accent: 'primary',
        steps: [
            {
                title: 'Sign up & verify',
                description: 'Create your account and complete a quick identity check — takes under two minutes.',
                icon: <UserCheck size={26} />,
            },
            {
                title: 'Post your parcel',
                description: 'Share pickup, destination, and parcel details, then choose a verified traveler on your route.',
                icon: <PackagePlus size={26} />,
            },
            {
                title: 'Track until delivered',
                description: 'Follow the journey live and get confirmation the moment it reaches your receiver.',
                icon: <PackageCheck size={26} />,
            },
        ],
        cta: { label: 'Send a Parcel', href: '#for-you' },
    },
    traveler: {
        label: 'For Travelers',
        accent: 'secondary',
        steps: [
            {
                title: 'Sign up & verify',
                description: 'Create your account and complete a quick identity check — takes under two minutes.',
                icon: <UserCheck size={26} />,
            },
            {
                title: 'Add your trip',
                description: 'Tell us your route, travel date, and how much spare space you have.',
                icon: <Plane size={26} />,
            },
            {
                title: 'Carry & earn',
                description: 'Pick up the matched parcel, deliver it on your way, and get paid securely.',
                icon: <Wallet size={26} />,
            },
        ],
        cta: { label: 'Become a Traveler', href: '#for-you' },
    },
};

const HowItWorks = () => {
    const [active, setActive] = useState('sender');
    const flow = flows[active];
    const isSender = active === 'sender';

    return (
        <section id="how-it-works" className="bg-atmosphere-soft py-20 sm:py-24 bg-white/60">
            <div className="max-w-5xl mx-auto px-6 sm:px-10">
                <div className="text-center mb-10">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-lexend font-bold text-text-main mb-4 tracking-tight">How DostXpress Works</h2>
                    <p className="text-text-muted text-lg max-w-2xl mx-auto">One platform, two journeys. Pick the one that's yours.</p>
                </div>

                {/* Tab switcher */}
                <div className="flex justify-center mb-14">
                    <div className="inline-flex bg-gray-100 rounded-full p-1.5">
                        {Object.entries(flows).map(([key, f]) => (
                            <button
                                key={key}
                                onClick={() => setActive(key)}
                                className={`px-6 py-2.5 rounded-full font-semibold text-sm sm:text-base transition-colors ${active === key
                                        ? (key === 'sender' ? 'bg-primary text-white shadow' : 'bg-secondary text-text-main shadow')
                                        : 'text-text-muted hover:text-text-main'
                                    }`}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="relative"
                >
                    {/* Subtle journey connector — purely decorative, an abstraction
                        of "step 1 → step 2 → step 3" rather than a literal line tied
                        to each card's icon position. */}
                    <div className="hidden sm:flex items-center mb-3 px-[8%]" aria-hidden="true">
                        <span className={`w-2 h-2 rounded-full shrink-0 transition-colors duration-300 ${isSender ? 'bg-primary/40' : 'bg-secondary-dark/40'}`} />
                        <span className="flex-1 h-px bg-gray-300 mx-2" />
                        <span className={`w-2 h-2 rounded-full shrink-0 transition-colors duration-300 ${isSender ? 'bg-primary/40' : 'bg-secondary-dark/40'}`} />
                        <span className="flex-1 h-px bg-gray-300 mx-2" />
                        <span className={`w-2 h-2 rounded-full shrink-0 transition-colors duration-300 ${isSender ? 'bg-primary/40' : 'bg-secondary-dark/40'}`} />
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
                        >
                            {flow.steps.map((step, idx) => (
                                <div
                                    key={step.title}
                                    className="bg-white rounded-3xl border border-gray-200/70 shadow-sm p-7 flex flex-col"
                                >
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${isSender ? 'bg-primary-light text-primary' : 'bg-secondary-light text-secondary-dark'}`}>
                                        {step.icon}
                                    </div>
                                    <div className="text-xs font-bold tracking-wide mb-2 text-text-muted">STEP {idx + 1}</div>
                                    <h3 className="text-xl font-lexend font-bold mb-2 text-text-main">{step.title}</h3>
                                    <p className="text-text-muted leading-relaxed text-sm">{step.description}</p>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </motion.div>

                <div className="flex justify-center mt-12">
                    <a
                        href={flow.cta.href}
                        className={`px-8 py-3.5 rounded-full font-bold text-lg transition-transform hover:scale-[1.02] ${isSender ? 'bg-primary text-white hover:bg-primary-dark' : 'bg-secondary text-text-main hover:brightness-95'}`}
                    >
                        {flow.cta.label}
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
