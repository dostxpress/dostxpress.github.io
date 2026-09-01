import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, MapPin, Lock } from 'lucide-react';
import heroMapImage from '../assets/dostxpress-hero-map.jpeg';
import appStoreBadge from '../assets/Appstore.png';
import playStoreBadge from '../assets/Playstore.png';
import StoreBadge from './StoreBadge';
import { useEarlyAccess } from '../hooks/useEarlyAccess';

// Single reference for the Hero visual — replace the file at this path (keeping
// the same filename) to swap the image without touching the layout below.
const HERO_IMAGE = heroMapImage;

const trustPoints = [
    { icon: <ShieldCheck size={16} />, label: 'ID-verified travelers' },
    { icon: <MapPin size={16} />, label: 'Live parcel tracking' },
    { icon: <Lock size={16} />, label: 'Secure in-app payments' },
];

// Placeholder destinations — swap for the real store listing URLs once the app is published.
const APP_STORE_URL = '#';
const GOOGLE_PLAY_URL = '#';

// Hero background atmosphere — the handful of values that control how
// strong the blue/lavender glow reads against the light base. Raise the
// core/mid/soft opacities to intensify the whole atmosphere at once, or
// swap individual hex-as-rgb triples to shift the palette.
const ATMOSPHERE = {
    blue: '201, 222, 255', // #C9DEFF
    blueSoft: '220, 235, 255', // #DCEBFF
    lavender: '221, 208, 255', // #DDD0FF
    lavenderSoft: '233, 221, 255', // #E9DDFF
    lavenderPale: '240, 232, 255', // #F0E8FF
    core: 0.85,
    mid: 0.55,
    soft: 0.28,
};

const Hero = () => {
    const { openModal } = useEarlyAccess();

    return (
        <section id="top" className="relative overflow-hidden bg-gradient-to-b from-primary-light/35 via-primary-light/10 to-offwhite">
        {/* Decorative background atmosphere — purely visual, sits behind all Hero content */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {/* Subtle dot pattern, upper-left */}
            <div
                className="absolute top-2 left-2 sm:top-6 sm:left-8 w-40 h-40 sm:w-56 sm:h-56 opacity-[0.12]"
                style={{
                    backgroundImage: 'radial-gradient(circle, #7DA6E8 1px, transparent 1px)',
                    backgroundSize: '16px 16px',
                }}
            />

            {/* Blue atmosphere — left, reaching toward the lower-center */}
            <div
                className="absolute -top-[8%] -left-[18%] w-[420px] h-[520px] sm:w-[680px] sm:h-[760px] lg:w-[820px] lg:h-[880px] opacity-70 sm:opacity-100 blur-2xl"
                style={{
                    backgroundImage: `radial-gradient(ellipse 60% 55% at 40% 40%, rgba(${ATMOSPHERE.blue}, ${ATMOSPHERE.core}) 0%, rgba(${ATMOSPHERE.blueSoft}, ${ATMOSPHERE.mid}) 45%, rgba(${ATMOSPHERE.blueSoft}, 0) 75%)`,
                }}
            />

            {/* Lavender atmosphere — upper right through the right side, behind the map visual */}
            <div
                className="absolute -top-[10%] -right-[14%] w-[380px] h-[560px] sm:w-[620px] sm:h-[820px] lg:w-[760px] lg:h-[920px] opacity-70 sm:opacity-100 blur-2xl"
                style={{
                    backgroundImage: `radial-gradient(ellipse 55% 60% at 55% 35%, rgba(${ATMOSPHERE.lavender}, ${ATMOSPHERE.core}) 0%, rgba(${ATMOSPHERE.lavenderSoft}, ${ATMOSPHERE.mid}) 45%, rgba(${ATMOSPHERE.lavenderSoft}, 0) 78%)`,
                }}
            />

            {/* Large organic blue → lavender wave — bottom right, the dominant atmospheric shape */}
            <div
                className="absolute -bottom-[18%] -right-[12%] w-[460px] h-[400px] sm:w-[820px] sm:h-[680px] lg:w-[1080px] lg:h-[860px] rotate-6 rounded-[46%_54%_60%_40%/54%_44%_56%_46%] opacity-75 sm:opacity-100 blur-xl"
                style={{
                    backgroundImage: `radial-gradient(ellipse at 35% 30%, rgba(${ATMOSPHERE.blue}, ${ATMOSPHERE.core}) 0%, rgba(${ATMOSPHERE.blue}, ${ATMOSPHERE.mid}) 32%, rgba(${ATMOSPHERE.lavender}, ${ATMOSPHERE.mid}) 60%, rgba(${ATMOSPHERE.lavenderSoft}, ${ATMOSPHERE.soft}) 80%, rgba(${ATMOSPHERE.lavenderSoft}, 0) 100%)`,
                }}
            />

            {/* Ambient glow directly behind the map illustration */}
            <div
                className="absolute top-[18%] right-[4%] w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] lg:w-[560px] lg:h-[560px] opacity-70 sm:opacity-100 blur-2xl"
                style={{
                    backgroundImage: `radial-gradient(circle, rgba(${ATMOSPHERE.lavenderPale}, ${ATMOSPHERE.mid}) 0%, rgba(${ATMOSPHERE.blueSoft}, ${ATMOSPHERE.soft}) 55%, rgba(${ATMOSPHERE.blueSoft}, 0) 78%)`,
                }}
            />

            {/* Faint decorative curve */}
            <svg
                className="hidden sm:block absolute top-10 left-0 w-full h-40 opacity-40"
                viewBox="0 0 1200 300"
                preserveAspectRatio="none"
                fill="none"
            >
                <path d="M-50 220 C 250 40, 650 260, 1250 60" stroke="#FFFFFF" strokeWidth="1.5" />
            </svg>
        </div>

        <div className="relative pt-28 sm:pt-32 pb-16 px-6 sm:px-10 max-w-7xl mx-auto z-10 overflow-hidden">
            <div className="grid md:grid-cols-[1fr_1.3fr] gap-y-10 gap-x-12 lg:gap-x-16 items-center">

                {/* Left: content */}
                <div className="flex flex-col items-start text-left">

                    {/* Category + live badge — doubles as the Early Access CTA */}
                    <motion.button
                        type="button"
                        onClick={openModal}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-primary-light border border-primary/20 text-primary px-4 py-1.5 rounded-full font-medium text-sm flex items-center gap-2 mb-6 shadow-sm cursor-pointer"
                    >
                        <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
                        Join Early Access & Get 70% Off
                    </motion.button>

                    {/* Main Headline */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-lexend font-bold text-text-main leading-[1.15] tracking-tight">
                        Send parcels with <span className="text-primary">people already going there.</span>
                    </h1>

                    <p className="mt-6 text-text-muted text-lg md:text-xl max-w-xl font-outfit">
                        DostXpress connects <span className="text-text-main font-medium">Senders</span> who need to move a parcel with <span className="text-text-main font-medium">Travelers</span> already heading that way, cheaper than courier, faster than post, and backed by verification at every step.
                    </p>

                    {/* Dual CTA */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-8 w-full sm:w-auto">
                        <a
                            href="#for-you"
                            className="w-full sm:w-auto text-center bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-full font-semibold text-lg transition-all hover:shadow-lg hover:scale-[1.02] active:scale-95"
                        >
                            Send a Parcel
                        </a>
                        <a
                            href="#for-you"
                            className="w-full sm:w-auto text-center bg-secondary hover:bg-secondary-dark text-ink px-8 py-3.5 rounded-full font-semibold text-lg transition-all hover:shadow-lg hover:scale-[1.02] active:scale-95"
                        >
                            Become a Traveler
                        </a>
                    </div>

                    {/* App download buttons */}
                    <div className="mt-8">
                        <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3">
                            <StoreBadge
                                src={appStoreBadge}
                                alt="Download on the App Store"
                                href={APP_STORE_URL}
                                heightClass="h-10 sm:h-11"
                            />
                            <StoreBadge
                                src={playStoreBadge}
                                alt="Get it on Google Play"
                                href={GOOGLE_PLAY_URL}
                                heightClass="h-[60px] sm:h-[65px]"
                            />
                        </div>
                        <p className="mt-3 text-xs text-text-muted">
                            Mobile apps launching soon on iOS and Android.
                        </p>
                    </div>

                    {/* Trust strip */}
                    <div className="flex flex-wrap md:flex-nowrap items-center gap-x-4 gap-y-3 mt-10 text-sm md:text-xs font-medium text-text-muted">
                        {trustPoints.map((point) => (
                            <div key={point.label} className="flex items-center gap-1.5 whitespace-nowrap">
                                <span className="text-primary">{point.icon}</span>
                                {point.label}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: hero visual */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="w-full"
                >
                    <img
                        src={HERO_IMAGE}
                        alt="DostXpress parcel delivery route map"
                        className="w-full h-auto max-w-full rounded-2xl shadow-md object-contain"
                    />
                </motion.div>
            </div>
        </div>
        </section>
    );
};

export default Hero;
