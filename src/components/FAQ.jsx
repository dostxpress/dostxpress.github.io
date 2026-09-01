import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqCategories = [
    {
        category: 'General',
        items: [
            {
                question: "What is DostXpress?",
                answer: "DostXpress is a peer-to-peer delivery platform that connects people who need to send parcels with travelers who have spare capacity on a trip they're already taking. It's a more affordable and human alternative to traditional courier services."
            },
            {
                question: "How does it work?",
                answer: "Senders post their parcel details and destination. Travelers browse requests that match their route and accept the ones that work for them. Payment is handled securely in-app, and both sides can track the parcel in real time until it's delivered."
            },
        ],
    },
    {
        category: 'Sending',
        items: [
            {
                question: "Are my parcels safe?",
                answer: "Safety is built into every step. All travelers complete a 5-step verification process (ID, phone, selfie/liveness, and address checks) before they can carry a parcel. Payments are held securely in-app, and live tracking plus post-delivery ratings add another layer of accountability."
            },
            {
                question: "What can I send?",
                answer: "Most everyday items are welcome — documents, gifts, small packages, and personal belongings. Illegal goods, hazardous materials, and other prohibited items are not permitted; the app flags these at the time of posting."
            },
            {
                question: "How much does it cost, and who sets the price?",
                answer: "Pricing is based on parcel size, weight, and distance, and is shown upfront before you confirm a match — with no hidden fees. Because there's no dedicated delivery fleet, prices are typically well below standard courier rates."
            },
        ],
    },
    {
        category: 'Travelers',
        items: [
            {
                question: "How and when do travelers get paid?",
                answer: "Traveler earnings are released once the receiver confirms the parcel has arrived. Payouts go directly to the traveler's linked account, and earnings history is visible in-app at any time."
            },
            {
                question: "Which routes and cities are supported?",
                answer: "Coverage grows with the traveler network — you'll see available travelers for your specific route when you post a parcel. We're expanding to new cities as more travelers join."
            },
        ],
    },
    {
        category: 'Support',
        items: [
            {
                question: "What happens if a parcel is lost or damaged?",
                answer: "Every delivery is tracked and tied to a verified sender and traveler, which makes accountability straightforward. If something goes wrong, our support team steps in to investigate and resolve it — reach out through in-app support."
            },
        ],
    },
];

const FAQ = () => {
    const [openQuestion, setOpenQuestion] = useState(null);

    return (
        <section id="faq" className="bg-atmosphere-faint py-20 sm:py-24 max-w-4xl mx-auto px-6 sm:px-10">
            <div className="text-center mb-14">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-lexend font-bold text-text-main tracking-tight">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-10">
                {faqCategories.map((cat) => (
                    <div key={cat.category}>
                        <div className="text-xs font-bold tracking-widest text-primary/60 uppercase mb-4">{cat.category}</div>
                        <div className="space-y-4">
                            {cat.items.map((faq) => {
                                const isOpen = openQuestion === faq.question;
                                return (
                                    <div key={faq.question} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                                        <button
                                            className="w-full text-left px-6 py-5 flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                                            onClick={() => setOpenQuestion(isOpen ? null : faq.question)}
                                        >
                                            <span className="font-lexend font-bold tracking-tight text-lg text-text-main">{faq.question}</span>
                                            <ChevronDown className={`transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                                        </button>
                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3, ease: 'easeOut' }}
                                                    className="px-6 pb-5 text-text-muted leading-relaxed"
                                                >
                                                    {faq.answer}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FAQ;
