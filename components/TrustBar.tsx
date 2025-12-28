
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const TrustBar: React.FC = () => {
  const { t } = useLanguage();
  
  const tools = [
    { name: 'Meta', icon: 'ads_click' },
    { name: 'Google IA', icon: 'psychology' },
    { name: 'WhatsApp', icon: 'chat' },
    { name: 'n8n', icon: 'account_tree' },
    { name: 'Skrill', icon: 'wallet' }
  ];

  return (
    <div className="w-full max-w-[1400px] px-6 md:px-12 py-12 border-y border-white/5 bg-luxe-noir/20 backdrop-blur-sm relative overflow-hidden">
      <div className="flex flex-col items-center gap-8 relative z-10">
        <div className="flex flex-col items-center gap-1">
          <p className="text-[10px] font-bold text-soft-oat-muted uppercase tracking-[0.4em] text-center opacity-60">
            {t('hero.trust')}
          </p>
          <span className="text-[8px] text-soft-oat-muted/30 uppercase tracking-widest font-light italic">Compatible with leading platforms</span>
        </div>
        
        {/* Contenedor con efecto de barrido en el texto e iconos */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-20 animate-neon-text-sweep neon-sweep-text-effect">
           {tools.map((tool, i) => (
             <div key={i} className="flex items-center gap-3 transition-transform duration-300 hover:scale-105">
               <span className="material-symbols-outlined text-3xl">
                 {tool.icon}
               </span>
               <span className="text-lg font-serif font-medium tracking-tight">
                 {tool.name}
               </span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
