import React from 'react';
import { motion } from 'framer-motion';
import { Package, Car, MapPin, ArrowRight, ArrowDown, Leaf, HelpCircle, Lightbulb, Rocket } from 'lucide-react';

// Reuses the exact pale/accent pairs already established for the Trust &
// Safety pillar cards (#EAF1FF/#2454D8 and #E8F8ED/#159447), plus the site's
// existing amber family, so the journey's colors aren't a new palette.
const journeyNodes = [
    { icon: <Package size={30} />, title: 'Sender', description: 'Has a parcel that needs to go', bg: '#EAF1FF', accent: '#2454D8' },
    { icon: <Car size={30} />, title: 'Traveler', description: 'Already traveling that way', bg: '#FEF3D9', accent: '#B8790F' },
    { icon: <MapPin size={30} />, title: 'Destination', description: 'Parcel reaches its destination', bg: '#E8F8ED', accent: '#159447' },
];

const JourneyNode = ({ node }) => (
    <div className="flex flex-col items-center text-center gap-3 w-32">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: node.bg, color: node.accent }}>
            {node.icon}
        </div>
        <div className="text-base sm:text-lg font-lexend font-bold text-white">{node.title}</div>
        <div className="text-sm text-white/65 leading-snug">{node.description}</div>
    </div>
);

const cards = [
    {
        label: 'THE PROBLEM',
        title: 'Why take the long way?',
        description: "Small and urgent parcels shouldn't have to wait for the next delivery cycle or cost disproportionately more just because they're small.",
        icon: <HelpCircle size={22} />,
        accent: '#FB923C', // warm orange
    },
    {
        label: 'THE IDEA',
        title: 'Someone is already going there.',
        description: 'DostXpress matches your parcel with a verified traveler already heading toward its destination.',
        icon: <Lightbulb size={22} />,
        accent: '#4ADE80', // green
    },
    {
        label: 'THE FUTURE',
        title: 'Delivery powered by journeys.',
        description: "We're building a network where everyday travel can become a smarter, faster and more affordable way to move things.",
        icon: <Rocket size={22} />,
        accent: '#60A5FA', // blue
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
            <div className="grid grid-cols-1 md:grid-cols-[0.92fr_1.08fr] gap-10 md:gap-16 items-start">
                {/* Left: story */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5 }}
                    className="text-left"
                >
                    <div className="text-sm font-semibold tracking-wide text-white/70 mb-3">About DostXpress</div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-lexend font-bold text-white mb-6 tracking-tight">
                        Why send a parcel the long way?
                    </h2>
                    <p className="text-secondary text-xl sm:text-2xl font-lexend font-bold mb-5">
                        Sometimes, someone is already going there.
                    </p>
                    <p className="text-white/80 text-lg mb-10">
                        DostXpress connects people who need to send small or urgent parcels with verified travelers already heading toward the same destination.
                    </p>

                    {/* Journey: Sender → Traveler → Destination. Desktop uses an
                        interleaved grid (node, connector, node, connector, node)
                        so the connecting arrow only ever occupies the gap between
                        circles, never passing behind them — same technique as the
                        5-step verification connector elsewhere on the site. */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                    >
                        <div className="hidden sm:grid grid-cols-[auto_1fr_auto_1fr_auto] items-start justify-center">
                            <JourneyNode node={journeyNodes[0]} />
                            <div className="h-16 sm:h-20 flex items-center justify-center px-2" aria-hidden="true">
                                <div className="w-full border-t-2 border-dashed" style={{ borderColor: `${journeyNodes[1].accent}55` }} />
                                <ArrowRight size={20} className="shrink-0 -ml-1" style={{ color: journeyNodes[1].accent }} />
                            </div>
                            <JourneyNode node={journeyNodes[1]} />
                            <div className="h-16 sm:h-20 flex items-center justify-center px-2" aria-hidden="true">
                                <div className="w-full border-t-2 border-dashed" style={{ borderColor: `${journeyNodes[2].accent}55` }} />
                                <ArrowRight size={20} className="shrink-0 -ml-1" style={{ color: journeyNodes[2].accent }} />
                            </div>
                            <JourneyNode node={journeyNodes[2]} />
                        </div>

                        <div className="sm:hidden flex flex-col items-center gap-2">
                            <JourneyNode node={journeyNodes[0]} />
                            <ArrowDown size={20} className="my-1" style={{ color: journeyNodes[1].accent }} aria-hidden="true" />
                            <JourneyNode node={journeyNodes[1]} />
                            <ArrowDown size={20} className="my-1" style={{ color: journeyNodes[2].accent }} aria-hidden="true" />
                            <JourneyNode node={journeyNodes[2]} />
                        </div>
                    </motion.div>

                    {/* Key brand statement */}
                    <div className="flex items-start gap-3 bg-white/5 border border-white/15 rounded-2xl px-6 py-5 mt-10">
                        <Leaf size={20} className="shrink-0 mt-0.5 text-[#4ADE80]" />
                        <p className="text-sm leading-relaxed">
                            <span className="text-white">We don't create another journey. </span>
                            <span className="text-[#4ADE80]">We make better use of the ones already happening.</span>
                        </p>
                    </div>
                </motion.div>

                {/* Right: three cards, uniform sizing so they read as one coherent group.
                    NOTE: the motion props below (initial/whileInView/viewport/transition/
                    whileHover) are the existing, approved entrance + hover animation and
                    are intentionally left untouched — only className/style/markup changed. */}
                <div className="flex flex-col gap-6">
                    {cards.map((card, idx) => (
                        <motion.div
                            key={card.label}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.4, delay: idx * 0.08 }}
                            whileHover={{ y: -4, transition: { duration: 0.3, ease: 'easeOut' } }}
                            className="relative bg-white/10 backdrop-blur-md rounded-3xl border border-white/15 hover:border-white/25 shadow-sm hover:shadow-lg transition-shadow duration-300 p-8 min-h-[200px]"
                        >
                            {/* Subtle colored accent along the left edge — soft glow, not a hard border */}
                            <div
                                className="absolute left-0 top-3 bottom-3 w-1 rounded-full pointer-events-none"
                                style={{ backgroundColor: `${card.accent}99`, boxShadow: `0 0 8px 0px ${card.accent}55` }}
                                aria-hidden="true"
                            />
                            <div className="flex items-start gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${card.accent}22`, color: card.accent }}>
                                    {card.icon}
                                </div>
                                <div>
                                    <div className="text-xs font-bold tracking-wide uppercase mb-1" style={{ color: card.accent }}>{card.label}</div>
                                    <h3 className="text-xl font-lexend font-bold text-white">{card.title}</h3>
                                </div>
                            </div>
                            <p className="text-white/75 text-base leading-relaxed">{card.description}</p>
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
