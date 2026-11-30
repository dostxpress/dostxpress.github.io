import React from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LeftBehind from './components/LeftBehind';
import HowItWorks from './components/HowItWorks';
import Trust from './components/Trust';
import Carry from './components/Carry';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <LeftBehind />
        <HowItWorks />
        <Trust />
        <Carry />
        <FAQ />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
