import React from 'react';
import { motion } from 'framer-motion';
import { Package, Plane } from 'lucide-react';
import appStoreBadge from '../assets/Appstore.png';
import playStoreBadge from '../assets/Playstore.png';
import StoreBadge from './StoreBadge';

const FinalCTA = () => {
    return (
        <section className="px-6 sm:px-10 max-w-6xl mx-auto py-4">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden bg-primary rounded-[2.5rem] px-8 sm:px-12 py-14 text-center text-white shadow-xl"
            >
                {/* Extremely faint route line — brand texture only, never meant to be consciously noticed */}
                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    viewBox="0 0 800 300"
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden="true"
                >
                    <path d="M-50 240 C 220 90, 580 340, 850 110" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="1 10" opacity="0.07" />
                </svg>

                <div className="relative z-10">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-lexend font-bold mb-4 tracking-tight">
                        Ready to get started?
                    </h2>
                    <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
                        Whether you need to send something or you're already on your way somewhere, DostXpress has a place for you.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href="#for-you"
                            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-primary px-8 py-3.5 rounded-full font-bold text-lg hover:shadow-lg hover:scale-[1.02] transition-transform"
                        >
                            <Package size={20} /> Send a Parcel
                        </a>
                        <a
                            href="#for-you"
                            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-secondary text-text-main px-8 py-3.5 rounded-full font-bold text-lg hover:shadow-lg hover:scale-[1.02] transition-transform"
                        >
                            <Plane size={20} /> Become a Traveler
                        </a>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
                        <StoreBadge src={appStoreBadge} alt="Download on the App Store" href="#" heightClass="h-10 sm:h-11" />
                        <StoreBadge src={playStoreBadge} alt="Get it on Google Play" href="#" heightClass="h-[60px] sm:h-[65px]" />
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default FinalCTA;
