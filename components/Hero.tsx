
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="w-full max-w-[1400px] px-6 md:px-12 pt-20 pb-28 md:pt-40 md:pb-40 flex flex-col items-center text-center relative">
      {/* Elemento decorativo flotante */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-mint-accent/10 blur-[120px] rounded-full animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-mint-glow/5 blur-[150px] rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-[0_0_40px_rgba(175,250,211,0.15)] animate-fade-in-up">
        <span className="flex h-2 w-2 rounded-full bg-mint-accent shadow-[0_0_15px_#affad3] animate-pulse"></span>
        <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-soft-oat-muted">{t('hero.tag')}</span>
      </div>
      
      <div className="mt-10 space-y-4">
        <div className="text-reveal-container">
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-serif font-medium leading-[1.05] md:leading-[1] tracking-tight text-soft-oat">
            <span className="text-reveal-item">{t('hero.title')}</span>
          </h1>
        </div>
        <br />
        <div className="text-reveal-container">
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-serif font-medium leading-[1.05] md:leading-[1] tracking-tight">
            <span 
              className="text-reveal-item italic luxury-shimmer-mint font-light" 
              style={{ animationDelay: '0.3s' }}
            >
              {t('hero.titleItalic')}
            </span>
          </h1>
        </div>
      </div>
      
      <p className="mt-10 text-soft-oat-muted text-lg md:text-2xl font-light leading-relaxed max-w-4xl mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
        {t('hero.description')}
      </p>
      
      <div className="mt-16 flex flex-col sm:flex-row gap-8 w-full sm:w-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '1s' }}>
        <button 
          onClick={() => document.getElementById('whatsapp-protocol')?.scrollIntoView({ behavior: 'smooth' })}
          className="h-20 px-14 rounded-full bg-mint-accent text-luxe-noir font-bold text-sm tracking-[0.3em] uppercase hover:scale-105 transition-all shadow-[0_25px_50px_rgba(175,250,211,0.25)] flex items-center justify-center group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-white translate-y-full transition-transform duration-500 group-hover:translate-y-0"></div>
          <span className="relative z-10 flex items-center">
            {t('hero.btnPrimary')}
            <span className="material-symbols-outlined ml-3 group-hover:translate-x-2 transition-transform">arrow_forward</span>
          </span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
