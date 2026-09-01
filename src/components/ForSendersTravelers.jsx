import React from 'react';
import { motion } from 'framer-motion';
import { Package, Car, Check } from 'lucide-react';

const senderPoints = [
    'Post your parcel details and destination in under a minute',
    'Compare verified travelers already heading your way',
    'Pay securely in-app and track your parcel live',
];

const travelerPoints = [
    'Add an upcoming trip and how much space you can spare',
    'Get matched with parcels that fit your route',
    'Earn money for a trip you were already making',
];

const ForSendersTravelers = () => {
    return (
        <section id="for-you" className="bg-atmosphere-soft py-20 sm:py-24 px-6 sm:px-10 max-w-7xl mx-auto">
            <div className="text-center mb-14">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-lexend font-bold text-text-main mb-4 tracking-tight">
                    Two sides of the same journey
                </h2>
                <p className="text-text-muted text-lg max-w-2xl mx-auto">
                    DostXpress works because both sides win: senders get an affordable, human way to deliver, and travelers earn from trips they're already taking.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Senders */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ scale: 1.012, y: -5, transition: { duration: 0.3, ease: 'easeOut' } }}
                    className="group rounded-[2.5rem] p-8 sm:p-10 bg-primary text-white shadow-xl hover:shadow-2xl transition-shadow duration-300 flex flex-col"
                >
                    <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                        <Package size={28} />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-lexend font-bold mb-3 tracking-tight">For Senders</h3>
                    <p className="text-white/80 mb-6 leading-relaxed">Need to get a parcel somewhere without the cost or wait of traditional courier?</p>
                    <ul className="space-y-3 mb-8 flex-1">
                        {senderPoints.map((point) => (
                            <li key={point} className="flex items-start gap-3 text-white/90">
                                <Check size={18} className="mt-0.5 shrink-0" />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                    <a
                        href="#how-it-works"
                        className="mt-auto inline-block text-center bg-white text-primary rounded-full py-3.5 font-bold hover:shadow-lg hover:scale-[1.01] transition-transform"
                    >
                        Send a Parcel
                    </a>
                </motion.div>

                {/* Travelers */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    whileHover={{ scale: 1.012, y: -5, transition: { duration: 0.3, ease: 'easeOut' } }}
                    className="group rounded-[2.5rem] p-8 sm:p-10 bg-secondary text-ink shadow-xl hover:shadow-2xl transition-shadow duration-300 flex flex-col"
                >
                    <div className="w-14 h-14 rounded-2xl bg-ink/10 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                        <Car size={28} />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-lexend font-bold mb-3 tracking-tight">For Travelers</h3>
                    <p className="text-ink/70 mb-6 leading-relaxed">Already traveling somewhere? Turn your spare luggage space into extra income.</p>
                    <ul className="space-y-3 mb-8 flex-1">
                        {travelerPoints.map((point) => (
                            <li key={point} className="flex items-start gap-3 text-ink/90">
                                <Check size={18} className="mt-0.5 shrink-0" />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                    <a
                        href="#how-it-works"
                        className="mt-auto inline-block text-center bg-white text-text-main rounded-full py-3.5 font-bold hover:shadow-lg hover:scale-[1.01] transition-transform"
                    >
                        Become a Traveler
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default ForSendersTravelers;
