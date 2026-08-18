import React from 'react';
import { motion } from 'framer-motion';
import { PackagePlus, Users, PackageCheck } from 'lucide-react';

const steps = [
    {
        icon: <PackagePlus size={22} />,
        title: 'Post your parcel',
        description: 'Tell us what you’re sending and where it needs to go.',
    },
    {
        icon: <Users size={22} />,
        title: 'Get matched',
        description: 'A verified traveler already heading that way picks it up.',
    },
    {
        icon: <PackageCheck size={22} />,
        title: 'Delivered, tracked',
        description: 'Follow it live until it’s handed over safely.',
    },
];

const ConceptStrip = () => {
    return (
        <section className="bg-atmosphere-faint px-6 sm:px-10 max-w-6xl mx-auto pb-16">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
                className="bg-white border border-gray-200/70 rounded-[2rem] shadow-sm px-6 sm:px-10 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8"
            >
                {steps.map((step, idx) => (
                    <div key={step.title} className="flex items-start gap-4">
                        <div className="shrink-0 w-11 h-11 rounded-full bg-primary-light text-primary flex items-center justify-center font-bold">
                            {step.icon}
                        </div>
                        <div>
                            <div className="text-xs font-bold text-primary tracking-wide mb-1">STEP {idx + 1}</div>
                            <h3 className="font-lexend font-bold text-text-main text-lg mb-1">{step.title}</h3>
                            <p className="text-text-muted text-sm leading-relaxed">{step.description}</p>
                        </div>
                    </div>
                ))}
            </motion.div>
        </section>
    );
};

export default ConceptStrip;
