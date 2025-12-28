
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Comparison: React.FC = () => {
  const { t } = useLanguage();
  const items = t('comparison.items');

  return (
    <section className="w-full max-w-[1400px] px-6 md:px-12 py-24 md:py-32">
      <div className="text-center mb-16 md:mb-24">
        <h2 className="text-4xl md:text-6xl font-serif text-soft-oat tracking-tight">
          {t('comparison.title')} <span className="italic luxury-shimmer-mint">{t('comparison.titleItalic')}</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        {/* VS Badge */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-16 rounded-full bg-luxe-noir border border-white/10 hidden md:flex items-center justify-center z-20 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <span className="text-mint-accent font-bold italic font-serif">vs</span>
        </div>

        {/* Old Way */}
        <div className="rounded-[2rem] bg-white/[0.02] border border-white/5 p-8 md:p-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-40 h-40 bg-red-500/5 blur-[60px] rounded-full"></div>
          <h3 className="text-xl font-bold text-soft-oat-muted mb-8 uppercase tracking-widest flex items-center gap-3">
             <span className="material-symbols-outlined text-red-400">cancel</span>
             {t('comparison.oldWay')}
          </h3>
          <ul className="space-y-6">
            {Array.isArray(items) && items.map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-soft-oat-muted/60 font-light group-hover:text-soft-oat-muted transition-colors">
                <span className="material-symbols-outlined text-sm mt-1">remove</span>
                <span>{item.old}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* New Way */}
        <div className="rounded-[2rem] bg-mint-accent/5 border border-mint-accent/20 p-8 md:p-12 relative overflow-hidden group shadow-[0_0_50px_rgba(175,250,211,0.05)]">
          <div className="absolute top-0 right-0 w-40 h-40 bg-mint-accent/10 blur-[60px] rounded-full"></div>
          <h3 className="text-xl font-bold text-mint-accent mb-8 uppercase tracking-widest flex items-center gap-3">
             <span className="material-symbols-outlined">verified</span>
             {t('comparison.newWay')}
          </h3>
          <ul className="space-y-6">
            {Array.isArray(items) && items.map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-soft-oat font-medium group-hover:translate-x-1 transition-transform">
                <span className="material-symbols-outlined text-mint-accent">check_circle</span>
                <span>{item.new}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
