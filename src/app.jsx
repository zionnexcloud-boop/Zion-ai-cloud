import React from 'react';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import TechTraining from '@/components/TechTraining';
import Franchise from '@/components/Franchise';
import KeyStrengths from '@/components/KeyStrengths';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <>
      <Helmet>
        <title>ZIONNEX - AI & Cloud Automation Solutions | Technology Training & Franchise</title>
        <meta name="description" content="ZIONNEX provides cutting-edge AI & Cloud Automation, Chatbots, CRM, HR Automation, Marketing Solutions, and Technology Training Programs. Explore our franchise opportunities." />
      </Helmet>
      <div className="min-h-screen bg-slate-950">
        <Navigation />
        <Hero />
        <About />
        <Services />
        <TechTraining />
        <Franchise />
        <KeyStrengths />
        <Contact />
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;