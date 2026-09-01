import React from 'react';
import { motion } from 'framer-motion';
import { Train, Bus, Bike, Plane, Car } from 'lucide-react';

const transports = [
    { icon: <Train size={32} />, label: "Train" },
    { icon: <Bus size={32} />, label: "Bus" },
    { icon: <Car size={32} />, label: "Car" },
    { icon: <Bike size={32} />, label: "Bike" },
    { icon: <Plane size={32} />, label: "Flight" },
];

const TransportCoverage = () => {
    return (
        <section className="bg-atmosphere-faint py-20 sm:py-24 px-6 sm:px-10 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
                className="text-center mb-12"
            >
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-lexend font-bold text-text-main mb-4 tracking-tight">
                    Wherever they're headed, your parcel can ride along
                </h2>
                <p className="text-text-muted text-lg max-w-2xl mx-auto">
                    Travelers use every mode of transport. Your parcel just needs one going the right way.
                </p>
            </motion.div>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 sm:gap-6">
                {transports.map((t, idx) => (
                    <motion.div
                        key={t.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.4, delay: idx * 0.06 }}
                        whileHover={{ y: -4, transition: { duration: 0.3, ease: 'easeOut' } }}
                        className="group flex flex-col items-center justify-center gap-3 bg-white border border-gray-200/70 rounded-2xl p-6 text-primary hover:border-primary/40 hover:shadow-md transition-[border-color,box-shadow] duration-300"
                    >
                        <span className="transition-transform duration-300 group-hover:scale-110">{t.icon}</span>
                        <span className="font-semibold text-text-main text-sm">{t.label}</span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default TransportCoverage;
