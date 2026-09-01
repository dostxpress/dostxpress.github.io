import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, MapPin, Star, IdCard, Phone, MapPinned, Fingerprint, BadgeCheck } from 'lucide-react';

const pillars = [
    {
        icon: <ShieldCheck size={26} />,
        title: 'KYC-verified travelers',
        description: 'Every traveler completes government ID verification before carrying a single parcel.',
        cardBg: 'bg-[#EAF1FF]',
        cardBorder: 'border-[#2454D8]/15',
        accent: 'text-[#2454D8]',
    },
    {
        icon: <Lock size={26} />,
        title: 'Secure in-app payments',
        description: 'Money is held securely in-app and released only once delivery is confirmed.',
        cardBg: 'bg-[#F5EAFE]',
        cardBorder: 'border-[#7B20D8]/15',
        accent: 'text-[#7B20D8]',
    },
    {
        icon: <MapPin size={26} />,
        title: 'Live parcel tracking',
        description: 'Senders and receivers can follow the parcel\'s journey in real time, end to end.',
        cardBg: 'bg-[#E8F8ED]',
        cardBorder: 'border-[#159447]/15',
        accent: 'text-[#159447]',
    },
    {
        icon: <Star size={26} />,
        title: 'Ratings & support',
        description: 'Every completed delivery is rated, and our support team is reachable if anything goes wrong.',
        cardBg: 'bg-[#FFF5DC]',
        cardBorder: 'border-[#D97706]/15',
        accent: 'text-[#D97706]',
    },
];

const verificationSteps = [
    { icon: <IdCard size={24} />, label: 'Government ID check' },
    { icon: <Phone size={24} />, label: 'Phone verification' },
    { icon: <Fingerprint size={24} />, label: 'Selfie & liveness check' },
    { icon: <MapPinned size={24} />, label: 'Address confirmation' },
    { icon: <BadgeCheck size={24} />, label: 'Verified badge issued' },
];

const VerificationBadge = ({ step, idx }) => (
    <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.4, delay: idx * 0.08 }}
        className="flex flex-col items-center text-center gap-3.5"
    >
        <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
            {step.icon}
        </div>
        <span className="text-sm text-white/80 font-medium leading-tight">{idx + 1}. {step.label}</span>
    </motion.div>
);

const TrustSafety = () => {
    return (
        <section id="trust-safety" className="bg-atmosphere-soft py-20 sm:py-24 px-6 sm:px-10 max-w-7xl mx-auto">
            <div className="text-center mb-14">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-lexend font-bold text-text-main mb-4 tracking-tight">Trust & Safety, built in</h2>
                <p className="text-text-muted text-lg max-w-2xl mx-auto">
                    Handing a parcel to a stranger only works when trust is designed in from the start.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                {pillars.map((pillar, idx) => (
                    <motion.div
                        key={pillar.title}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.4, delay: idx * 0.08 }}
                        className={`${pillar.cardBg} rounded-3xl border ${pillar.cardBorder} shadow-sm p-7`}
                    >
                        <div className={`w-14 h-14 rounded-2xl bg-white/60 ${pillar.accent} flex items-center justify-center mb-5`}>
                            {pillar.icon}
                        </div>
                        <h3 className={`text-lg font-lexend font-bold mb-2 ${pillar.accent}`}>{pillar.title}</h3>
                        <p className="text-text-muted text-sm leading-relaxed">{pillar.description}</p>
                    </motion.div>
                ))}
            </div>

            {/* Verification process */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
                className="bg-primary-dark rounded-[2.5rem] p-8 sm:p-12 text-white"
            >
                <h3 className="text-2xl sm:text-3xl font-lexend font-bold mb-2 text-center">Our 5-step traveler verification</h3>
                <p className="text-white/70 text-center mb-10 max-w-xl mx-auto">Every traveler on DostXpress passes all five checks before they can accept a parcel.</p>
                {/* Desktop: badges and connector segments interleaved in one grid
                    (badge, gap-segment, badge, gap-segment, ...) so each line
                    segment only ever occupies the space between two circles,
                    never behind them. */}
                <div className="hidden sm:grid grid-cols-[1fr_0.6fr_1fr_0.6fr_1fr_0.6fr_1fr_0.6fr_1fr] items-start">
                    {verificationSteps.map((step, idx) => (
                        <React.Fragment key={step.label}>
                            <VerificationBadge step={step} idx={idx} />
                            {idx < verificationSteps.length - 1 && (
                                <div className="h-14 flex items-center px-1.5" aria-hidden="true">
                                    <motion.div
                                        initial={{ scaleX: 0, opacity: 0 }}
                                        whileInView={{ scaleX: 1, opacity: 1 }}
                                        viewport={{ once: true, margin: '-60px' }}
                                        transition={{ duration: 0.4, delay: 0.2 + idx * 0.08, ease: 'easeOut' }}
                                        className="w-full h-px bg-white/25 origin-left"
                                    />
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Mobile: existing 2-column layout, unchanged, no connector */}
                <div className="sm:hidden grid grid-cols-2 gap-5">
                    {verificationSteps.map((step, idx) => (
                        <VerificationBadge key={step.label} step={step} idx={idx} />
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default TrustSafety;
