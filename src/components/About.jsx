import React from 'react';
import { motion } from 'framer-motion';

const cards = [
    {
        label: 'THE PROBLEM',
        title: 'Why take the long way?',
        description: "Small and urgent parcels shouldn't have to wait for the next delivery cycle or cost disproportionately more just because they're small.",
    },
    {
        label: 'THE IDEA',
        title: 'Someone is already going there.',
        description: 'DostXpress matches your parcel with a verified traveler already heading toward its destination.',
    },
    {
        label: 'THE FUTURE',
        title: 'Delivery powered by journeys.',
        description: "We're building a network where everyday travel can become a smarter, faster and more affordable way to move things.",
    },
];

const About = () => {
    return (
        <section
            id="about"
            className="relative overflow-hidden bg-primary text-white py-20 sm:py-24"
            style={{
                backgroundImage:
                    'radial-gradient(ellipse 70% 60% at 18% 12%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 60%),' +
                    'radial-gradient(ellipse 65% 55% at 88% 85%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 60%),' +
                    'linear-gradient(160deg, #133bb7 0%, #0f2e8f 100%)',
            }}
        >
            <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
                {/* Left: story */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5 }}
                    className="text-left"
                >
                    <div className="text-sm font-semibold tracking-wide text-white/70 mb-3">About DostXpress</div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-lexend font-bold text-white mb-5 tracking-tight">
                        Why send a parcel the long way?
                    </h2>
                    <p className="text-white/80 text-lg mb-4">
                        Sometimes, you don't need a traditional courier. You just need someone who is already going there.
                    </p>
                    <p className="text-white/80 text-lg mb-4">
                        DostXpress connects people who need to send small or urgent parcels with verified travelers already heading toward the same destination.
                    </p>
                    <p className="text-white/80 text-lg mb-8">
                        Instead of sending every parcel through a separate delivery network, we put existing journeys to work.
                    </p>

                    <div className="text-sm font-semibold tracking-wide text-white/60 mb-2">Our idea</div>
                    <h3 className="text-xl sm:text-2xl font-lexend font-semibold text-white mb-3">
                        What if every journey could carry something more?
                    </h3>
                    <p className="text-white/80 text-lg mb-3">
                        Thousands of people travel between cities every day with unused space in their bags, vehicles, or luggage.
                    </p>
                    <p className="text-white/80 text-lg">
                        DostXpress connects those journeys with parcels that need to travel the same way.
                    </p>
                </motion.div>

                {/* Right: three cards, uniform sizing so they read as one coherent group */}
                <div className="flex flex-col gap-6">
                    {cards.map((card, idx) => (
                        <motion.div
                            key={card.label}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.4, delay: idx * 0.08 }}
                            className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/15 shadow-sm p-7 min-h-[180px] flex flex-col justify-center"
                        >
                            <div className="text-xs font-bold tracking-wide text-white/60 mb-3">{card.label}</div>
                            <h3 className="text-lg font-lexend font-bold mb-2 text-white">{card.title}</h3>
                            <p className="text-white/75 text-sm leading-relaxed">{card.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Closing brand statement — full-width, centered across both columns */}
            <motion.blockquote
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
                className="text-center text-xl sm:text-2xl font-lexend font-semibold text-white max-w-3xl mx-auto mt-16 md:mt-20"
            >
                “Faster when you need it. More affordable when it matters. Powered by people going your way.”
            </motion.blockquote>
            </div>
        </section>
    );
};

export default About;
