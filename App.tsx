import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProductOverview from './components/ProductOverview';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Specs from './components/Specs';
import AppSection from './components/AppSection';
import Audience from './components/Audience';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-fuchsia-100 selection:text-fuchsia-700">
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <About />
        <ProductOverview />
        <Features />
        <HowItWorks />
        <Specs />
        <AppSection />
        <Audience />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;