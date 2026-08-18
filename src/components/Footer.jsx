import React from 'react';
// Same cropped logo asset used in the header (Navbar.jsx); see that file
// for context on why the raw dostlogo.png isn't used directly.
import dostLogoHeader from '../assets/dostlogo-header.png';

const productLinks = [
    { label: 'For Senders & Travelers', href: '#for-you' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Trust & Safety', href: '#trust-safety' },
    { label: 'FAQ', href: '#faq' },
];

// No dedicated pages exist yet for these, so they're shown as "coming soon"
// rather than linking to nonexistent routes. About Us links to the existing
// on-page About DostXpress section instead of a separate page.
const comingSoonCompany = ['Careers', 'Blog'];
const comingSoonLegal = ['Privacy Policy', 'Terms of Service'];

const Footer = () => {
    return (
        <footer className="w-full bg-ink text-white pt-16 sm:pt-20 pb-10 px-6 sm:px-10 rounded-t-[3rem] mt-16">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-12 pb-14 border-b border-gray-800">
                    {/* Brand */}
                    <div>
                        <img src={dostLogoHeader} alt="DostXpress" className="h-9 sm:h-10 w-auto object-contain mb-4" />
                        <p className="text-gray-400 max-w-sm leading-relaxed">
                            Connecting senders with verified travelers already heading their way, making parcel delivery more affordable, convenient, and human.
                        </p>
                    </div>

                    {/* Product links */}
                    <div>
                        <h4 className="font-lexend font-bold mb-4 text-sm tracking-wide text-gray-300">PRODUCT</h4>
                        <ul className="space-y-3">
                            {productLinks.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company + Legal */}
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-lexend font-bold mb-4 text-sm tracking-wide text-gray-300">COMPANY</h4>
                            <ul className="space-y-3">
                                <li>
                                    <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                                        About Us
                                    </a>
                                </li>
                                {comingSoonCompany.map((label) => (
                                    <li key={label} className="text-gray-600 cursor-default" title="Coming soon">
                                        {label}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-lexend font-bold mb-4 text-sm tracking-wide text-gray-300">LEGAL</h4>
                            <ul className="space-y-3">
                                {comingSoonLegal.map((label) => (
                                    <li key={label} className="text-gray-600 cursor-default" title="Coming soon">
                                        {label}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
                    <div>&copy; 2026 DostXpress. All rights reserved.</div>
                    <div className="text-gray-600">Company & legal pages coming soon.</div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
