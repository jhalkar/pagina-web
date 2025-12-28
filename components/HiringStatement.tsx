
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const HiringStatement: React.FC = () => {
  const { t } = useLanguage();
  const items = t('hiring.items');

  return (
    <section className="w-full max-w-[1400px] px-6 md:px-12 py-24 md:py-32 relative overflow-hidden">
      {/* Luces de fondo sutiles */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-mint-accent/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative z-10">
        <div className="lg:col-span-5 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mint-accent/10 border border-mint-accent/20 text-mint-accent text-[10px] font-bold uppercase tracking-[0.2em]">
            <span className="material-symbols-outlined text-sm">handshake</span>
            {t('hiring.tag')}
          </div>
          <h2 className="text-4xl md:text-5xl font-serif leading-[1.1] text-soft-oat">
            {t('hiring.title')}
          </h2>
          <p className="text-soft-oat-muted text-lg font-light leading-relaxed">
            {t('hiring.desc')}
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-1 gap-6">
          {Array.isArray(items) && items.map((item, idx) => (
            <div key={idx} className="group flex items-start gap-6 p-8 rounded-3xl bg-white/[0.02] border border-white/5 transition-all duration-500 hover:bg-white/[0.05] hover:border-mint-accent/30">
              <div className="flex-shrink-0 size-16 rounded-2xl bg-luxe-noir-lighter border border-white/10 flex items-center justify-center text-mint-accent transition-transform group-hover:scale-110 group-hover:bg-mint-accent group-hover:text-luxe-noir">
                <span className="material-symbols-outlined text-3xl">{item.icon}</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-soft-oat group-hover:text-mint-accent transition-colors">
                  {item.t}
                </h3>
                <p className="text-soft-oat-muted text-sm font-light leading-relaxed">
                  {item.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HiringStatement;
