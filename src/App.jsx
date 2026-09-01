import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ConceptStrip from './components/ConceptStrip';
import ForSendersTravelers from './components/ForSendersTravelers';
import HowItWorks from './components/HowItWorks';
import TrustSafety from './components/TrustSafety';
import Features from './components/Features';
import TransportCoverage from './components/TransportCoverage';
import About from './components/About';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { EarlyAccessProvider } from './components/EarlyAccessModal';

function App() {
  return (
    <EarlyAccessProvider>
      <div className="min-h-screen bg-offwhite font-outfit text-text-main overflow-x-hidden">
        <Navbar />
        <Hero />
        <ConceptStrip />
        <ForSendersTravelers />
        <HowItWorks />
        <TrustSafety />
        <Features />
        <TransportCoverage />
        <About />
        <FAQ />
        <FinalCTA />
        <Footer />
      </div>
    </EarlyAccessProvider>
  );
}

export default App;
