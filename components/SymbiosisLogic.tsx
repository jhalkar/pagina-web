
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const SymbiosisLogic: React.FC = () => {
  const { t } = useLanguage();
  
  const points = [
    { problem: t('symbiosis.p1.prob'), solution: t('symbiosis.p1.sol'), icon: "trending_down" },
    { problem: t('symbiosis.p2.prob'), solution: t('symbiosis.p2.sol'), icon: "visibility" },
    { problem: t('symbiosis.p3.prob'), solution: t('symbiosis.p3.sol'), icon: "ads_click" }
  ];

  return (
    <section className="w-full max-w-[1400px] px-6 md:px-12 py-24 bg-white/5 rounded-[3rem] border border-white/10 my-20 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-mint-accent/5 blur-[100px] rounded-full"></div>
      <div className="max-w-4xl mx-auto text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif text-soft-oat mb-6">
          {t('symbiosis.title')} <span className="italic luxury-shimmer-mint">{t('symbiosis.titleItalic')}</span>?
        </h2>
        <p className="text-soft-oat-muted text-lg font-light max-w-2xl mx-auto">
          {t('symbiosis.desc')}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
        {points.map((p, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-6 group">
            <div className="size-20 rounded-2xl bg-luxe-noir border border-mint-accent/20 flex items-center justify-center text-mint-accent group-hover:scale-110 group-hover:border-mint-accent transition-all duration-500 shadow-[0_0_20px_rgba(175,250,211,0.1)]">
              <span className="material-symbols-outlined text-4xl">{p.icon}</span>
            </div>
            <div>
              <h4 className="text-xl font-bold text-soft-oat mb-3 group-hover:text-mint-accent transition-colors">{p.problem}</h4>
              <p className="text-soft-oat-muted text-sm font-light leading-relaxed px-4">
                {p.solution}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SymbiosisLogic;
