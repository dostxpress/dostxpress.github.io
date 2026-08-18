import React from 'react';
import { motion } from 'framer-motion';
import { PiggyBank, Route, Leaf, Handshake } from 'lucide-react';

const featureData = [
    {
        title: "Affordable by design",
        description: "No warehouses, no delivery fleet — just people already making the trip. That keeps prices well below traditional courier rates.",
        icon: <PiggyBank size={40} />,
        bgColor: "bg-primary",
        textColor: "text-white"
    },
    {
        title: "As fast as people travel",
        description: "Parcels move on real journeys, not through sorting hubs — often reaching the destination faster than standard shipping.",
        icon: <Route size={40} />,
        bgColor: "bg-secondary",
        textColor: "text-text-main"
    },
    {
        title: "Sustainable by nature",
        description: "Every delivery rides on a trip that was already happening, instead of adding another vehicle to the road.",
        icon: <Leaf size={40} />,
        bgColor: "bg-[#18A88A]",
        textColor: "text-white"
    },
    {
        title: "Built for both sides",
        description: "Senders get a cheaper, more personal way to ship. Travelers earn from journeys they were already taking.",
        icon: <Handshake size={40} />,
        bgColor: "bg-[#4030A8]",
        textColor: "text-white"
    }
];

const Features = () => {
    return (
        <section id="features" className="bg-atmosphere-faint py-20 sm:py-24 px-6 sm:px-10 max-w-7xl mx-auto">
            <div className="text-center mb-14">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-lexend font-bold text-text-main mb-4 tracking-tight">Why DostXpress</h2>
                <p className="text-text-muted text-lg max-w-2xl mx-auto">A different way to move parcels — built around people, not fleets.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                {featureData.map((feature, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className={`rounded-[3rem] p-10 flex flex-col justify-between min-h-[280px] ${feature.bgColor} ${feature.textColor} hover:-translate-y-2 transition-transform duration-300 shadow-xl`}
                    >
                        <div className="opacity-80">
                            {feature.icon}
                        </div>
                        <div>
                            <h3 className="text-3xl font-lexend font-bold mb-3 tracking-tight">{feature.title}</h3>
                            <p className="text-lg opacity-90 leading-relaxed font-outfit">{feature.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Features;
