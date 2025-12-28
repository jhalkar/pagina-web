
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const CTA: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <section className="w-full max-w-[1400px] px-6 md:px-12 py-20 md:py-32">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0c1616] to-luxe-noir border border-border-subtle p-12 md:p-24 text-center group shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-mint-accent/5 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3 group-hover:bg-mint-accent/10 transition-colors duration-1000"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-mint-glow/5 blur-[120px] rounded-full -translate-x-1/3 translate-y-1/3 group-hover:bg-mint-glow/10 transition-colors duration-1000"></div>
        
        <div className="relative z-10 flex flex-col items-center gap-8">
          <h2 className="text-4xl md:text-6xl font-serif text-soft-oat tracking-tight max-w-4xl leading-tight">
            {t('cta.title')}
          </h2>
          <p className="text-soft-oat-muted text-lg max-w-xl font-light">
            {t('cta.desc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 mt-8">
            <button className="flex min-w-[220px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-16 px-10 bg-mint-accent hover:bg-white transition-all text-luxe-noir font-bold tracking-wide shadow-[0_0_40px_-10px_rgba(175,250,211,0.3)] hover:scale-105 hover:shadow-[0_0_60px_-15px_rgba(255,255,255,0.4)] duration-300">
              {t('cta.btn1')}
            </button>
          </div>
          <p className="text-[10px] text-soft-oat-muted/50 uppercase tracking-[0.3em] font-bold mt-4">
            {t('cta.limit')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
