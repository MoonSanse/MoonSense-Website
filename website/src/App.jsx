import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import HighlightSection from '@/components/HighlightSection';
import TokenRadarSection from '@/components/TokenRadarSection';
import FeaturesSection from '@/components/FeaturesSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';
import Header from '@/components/Header';

function App() {
  return (
    <>
      <Helmet>
        <title>MoonSense - Hunt the Next Moonshot with Precision</title>
        <meta name="description" content="AI-powered ERC20 discovery platform for early adopters. Scan ERC20s in real time with our powerful token radar." />
        <meta property="og:title" content="MoonSense - Hunt the Next Moonshot with Precision" />
        <meta property="og:description" content="AI-powered ERC20 discovery platform for early adopters. Scan ERC20s in real time with our powerful token radar." />
      </Helmet>
      
      <div className="relative min-h-screen bg-[#0a0a12] flex flex-col">
        <ParticleBackground />
        <Header />
        <main className="flex-grow">
          <HeroSection />
          <div id="about">
            <AboutSection />
          </div>
          <div id="highlight">
            <HighlightSection />
          </div>
          <div id="features">
            <FeaturesSection />
          </div>
          <TokenRadarSection />
        </main>
        <CTASection />
        <Footer />
        
        <Toaster />
      </div>
    </>
  );
}

export default App;