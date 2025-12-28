
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const ValueStack: React.FC = () => {
  const { t } = useLanguage();
  const items = t('valueStack.items');

  return (
    <section className="w-full max-w-[1400px] px-6 md:px-12 py-24 md:py-32 relative overflow-hidden">
      {/* Decorative background light */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-mint-accent/5 blur-[150px] rounded-full pointer-events-none -z-10"></div>
      
      <div className="text-center mb-20 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mint-accent/10 border border-mint-accent/20 text-mint-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
          <span className="material-symbols-outlined text-sm">inventory_2</span>
          {t('valueStack.tag')}
        </div>
        <h2 className="text-4xl md:text-6xl font-serif leading-[1.1] text-soft-oat mb-8">
          {t('valueStack.title')} <span className="italic luxury-shimmer-mint font-light">{t('valueStack.titleItalic')}</span>
        </h2>
        <p className="text-soft-oat-muted text-lg font-light leading-relaxed max-w-2xl mx-auto">
          {t('valueStack.desc')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.isArray(items) && items.map((item, idx) => (
          <div key={idx} className="group relative p-8 rounded-[2.5rem] bg-luxe-noir-lighter border border-white/5 transition-all duration-500 hover:border-mint-accent/40 hover:-translate-y-2 overflow-hidden">
            {/* Subtle glow effect inside */}
            <div className="absolute -top-24 -right-24 size-48 bg-mint-accent/5 blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative z-10 flex flex-col gap-6 h-full">
              <div className="size-16 rounded-2xl bg-luxe-noir border border-white/10 flex items-center justify-center text-mint-accent group-hover:bg-mint-accent group-hover:text-luxe-noir transition-all duration-500 shadow-[0_0_20px_rgba(175,250,211,0.1)]">
                <span className="material-symbols-outlined text-3xl">{item.icon}</span>
              </div>
              
              <div className="flex-1 space-y-3">
                <h3 className="text-xl font-bold text-soft-oat group-hover:text-mint-accent transition-colors">
                  {item.t}
                </h3>
                <p className="text-soft-oat-muted text-sm font-light leading-relaxed">
                  {item.d}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-[10px] text-mint-accent/60 font-bold uppercase tracking-widest">
                  <span className="w-1 h-1 rounded-full bg-mint-accent"></span>
                  Activo Integrado
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Special Summary Card */}
        <div className="lg:col-span-1 p-8 rounded-[2.5rem] bg-gradient-to-br from-mint-accent/10 to-transparent border border-mint-accent/30 flex flex-col justify-center gap-8 relative overflow-hidden group">
          <div className="absolute inset-0 bg-mint-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10">
            <div className="size-16 rounded-2xl bg-mint-accent text-luxe-noir flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(175,250,211,0.3)]">
              <span className="material-symbols-outlined text-3xl font-bold">handshake</span>
            </div>
            <p className="text-soft-oat text-base font-light italic leading-relaxed">
              "{t('valueStack.summary')}"
            </p>
            <div className="mt-8">
              <span className="text-soft-oat font-serif italic text-xl">— Alfha Centauri Team</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueStack;
