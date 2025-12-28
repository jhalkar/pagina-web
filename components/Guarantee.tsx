
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Guarantee: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <section className="w-full max-w-[1400px] px-6 md:px-12 py-12 md:py-24">
      <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-br from-[#0c1616] to-luxe-noir border border-border-subtle p-8 md:p-20 group shadow-2xl">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-mint-accent/5 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3 group-hover:bg-mint-accent/10 transition-colors duration-1000"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-mint-glow/5 blur-[120px] rounded-full -translate-x-1/3 translate-y-1/3 group-hover:bg-mint-glow/10 transition-colors duration-1000"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <div className="flex-1 space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mint-accent/10 border border-mint-accent/20 text-mint-accent text-[10px] md:text-xs font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-mint-accent animate-pulse shadow-[0_0_8px_#affad3]"></span>
              {t('guarantee.tag')}
            </div>
            <h2 className="text-3xl md:text-6xl font-serif text-soft-oat tracking-tight leading-tight">
              {t('guarantee.title')} <br className="hidden md:block" /> <span className="italic text-mint-glow">{t('guarantee.titleItalic')}</span>
            </h2>
            <p className="text-soft-oat-muted text-base md:text-lg font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
              {t('guarantee.desc')}
            </p>
            <div className="flex flex-col md:flex-row items-center gap-4 pt-4 md:pt-6">
               <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="size-8 md:size-10 rounded-full border-2 border-luxe-noir bg-luxe-noir-lighter flex items-center justify-center text-[8px] md:text-[10px] font-bold text-soft-oat">
                     {i === 4 ? '+50' : `U${i}`}
                   </div>
                 ))}
               </div>
               <span className="text-[8px] md:text-[10px] uppercase font-bold text-soft-oat-muted tracking-[0.2em]">{t('guarantee.label')}</span>
            </div>
          </div>

          <div className="flex-1 w-full flex justify-center mt-4 md:mt-0">
             <div className="relative size-64 sm:size-80 md:size-96 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-dashed border-mint-accent/20 animate-spin-slow"></div>
                <div className="absolute inset-6 rounded-full border border-dashed border-mint-glow/30 animate-[spin_15s_linear_infinite_reverse]"></div>
                <div className="size-48 sm:size-56 md:size-64 rounded-3xl bg-luxe-noir-lighter border border-white/5 shadow-2xl flex flex-col items-center justify-center text-center p-6 md:p-8 transition-all hover:scale-105 hover:border-mint-accent/30">
                  <span className="material-symbols-outlined text-4xl md:text-6xl text-mint-accent mb-3 md:mb-4">verified</span>
                  <h4 className="text-2xl md:text-3xl font-serif text-soft-oat mb-1 md:mb-2">15+</h4>
                  <p className="text-soft-oat-muted text-[8px] md:text-xs uppercase tracking-widest font-bold">{t('guarantee.calls')}</p>
                </div>
                <div className="absolute top-0 right-0 p-3 md:p-4 bg-mint-accent text-luxe-noir text-xs md:text-sm font-bold rounded-xl shadow-lg -rotate-12 translate-x-2 -translate-y-2 md:translate-x-4 md:-translate-y-4">
                  {t('guarantee.risk')}
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;
