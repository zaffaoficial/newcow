import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-black text-brand-white selection:bg-brand-accent selection:text-brand-black">
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <Features />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
};

export default App;