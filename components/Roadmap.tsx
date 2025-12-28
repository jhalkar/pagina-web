
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Roadmap: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <section id="insights" className="w-full max-w-[1400px] px-6 md:px-12 py-24">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 pb-6 border-b border-white/5 mb-16">
        <div className="flex flex-col gap-2">
          <p className="text-soft-oat text-4xl md:text-5xl font-serif italic tracking-tight font-bold">{t('roadmap.title')}</p>
          <p className="text-mint-accent font-bold tracking-widest text-[10px] uppercase">{t('roadmap.tag')}</p>
        </div>
        <p className="text-soft-oat-muted text-sm font-light leading-normal max-w-sm md:text-right">
          {t('roadmap.desc')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((idx) => (
          <div key={idx} className="group p-8 rounded-3xl bg-luxe-noir-lighter border border-white/5 hover:border-mint-accent/40 transition-all duration-500 hover:-translate-y-2">
            <div className="flex items-center justify-center size-14 rounded-2xl bg-mint-accent/10 text-mint-accent border border-mint-accent/20 mb-8 transition-transform group-hover:scale-110">
              <span className="material-symbols-outlined text-3xl">
                {idx === 1 ? 'smart_toy' : idx === 2 ? 'palette' : 'hub'}
              </span>
            </div>
            <h3 className="text-2xl font-serif text-soft-oat mb-4">{t(`roadmap.p${idx}.t`)}</h3>
            <p className="text-soft-oat-muted text-sm font-light leading-relaxed">{t(`roadmap.p${idx}.d`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Roadmap;
