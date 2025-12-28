
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Pillars: React.FC = () => {
  const { t } = useLanguage();
  
  const pillars = [
    {
      phase: t('pillars.f1.phase'),
      title: t('pillars.f1.title'),
      leader: t('pillars.f1.leader'),
      description: t('pillars.f1.desc'),
      icon: "verified_user",
      color: "from-mint-accent/20"
    },
    {
      phase: t('pillars.f2.phase'),
      title: t('pillars.f2.title'),
      leader: t('pillars.f2.leader'),
      description: t('pillars.f2.desc'),
      icon: "bolt",
      color: "from-blue-400/20"
    },
    {
      phase: t('pillars.f3.phase'),
      title: t('pillars.f3.title'),
      leader: t('pillars.f3.leader'),
      description: t('pillars.f3.desc'),
      icon: "query_stats",
      color: "from-purple-400/20"
    }
  ];

  return (
    <section id="methodology" className="w-full max-w-[1400px] px-6 md:px-12 pb-20 md:pb-32">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif italic text-soft-oat">{t('pillars.sectionTitle')}</h2>
        <p className="text-soft-oat-muted mt-4 font-light">{t('pillars.sectionDesc')}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pillars.map((pillar, idx) => (
          <div key={idx} className="group relative rounded-2xl bg-luxe-noir-lighter border border-white/5 p-8 transition-all duration-500 hover:border-mint-accent/30 hover:-translate-y-2">
            <div className={`absolute inset-0 bg-gradient-to-br ${pillar.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}></div>
            <div className="relative z-10">
              <span className="text-[10px] font-bold text-mint-accent uppercase tracking-widest">{pillar.phase}</span>
              <h3 className="text-2xl font-serif text-soft-oat mt-4 mb-2">{pillar.title}</h3>
              <p className="text-mint-accent/60 text-xs font-bold uppercase mb-6">
                {t('pillars.leaderPrefix')} {pillar.leader}
              </p>
              <p className="text-soft-oat-muted text-sm font-light leading-relaxed">
                {pillar.description}
              </p>
              <div className="mt-8 size-12 rounded-xl bg-white/5 flex items-center justify-center text-soft-oat border border-white/10 group-hover:bg-mint-accent group-hover:text-luxe-noir transition-all">
                <span className="material-symbols-outlined">{pillar.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pillars;
