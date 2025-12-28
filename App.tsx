
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Comparison from './components/Comparison';
import HiringStatement from './components/HiringStatement';
import Pillars from './components/Pillars';
import ValueStack from './components/ValueStack';
import SymbiosisLogic from './components/SymbiosisLogic';
import Team from './components/Team';
import WhatsAppProtocol from './components/WhatsAppProtocol';
import Guarantee from './components/Guarantee';
import CTA from './components/CTA';
import Footer from './components/Footer';
import InteractiveNodes from './components/InteractiveNodes';
import FloatingCTA from './components/FloatingCTA';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen text-soft-oat bg-luxe-noir overflow-x-hidden selection:bg-mint-accent selection:text-luxe-noir">
      {/* 1. Fondo de Nodos (Capa más profunda) */}
      <InteractiveNodes />

      {/* 2. Resplandores Atmosféricos (Capa intermedia) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
        <div className="absolute top-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-mint-accent/[0.03] blur-[150px]"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-mint-glow/[0.02] blur-[120px]"></div>
      </div>

      {/* 3. Contenido (Capa superior) */}
      <Navbar />
      <main className="flex flex-col items-center pt-20 relative z-[10]">
        <Hero />
        <TrustBar />
        <Comparison />
        <HiringStatement />
        <Pillars />
        {/* ValueStack añadido para maximizar el valor percibido antes del equipo */}
        <ValueStack />
        <SymbiosisLogic />
        <Team />
        <WhatsAppProtocol />
        <Guarantee />
        <CTA />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default App;
