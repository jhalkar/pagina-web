
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const FloatingCTA: React.FC = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[90] transition-all duration-500 w-[calc(100%-3rem)] max-w-xs ${visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
      <button 
        onClick={() => document.getElementById('whatsapp-protocol')?.scrollIntoView({ behavior: 'smooth' })}
        className="w-full h-14 bg-mint-accent text-luxe-noir font-bold text-xs uppercase tracking-widest rounded-full shadow-[0_15px_40px_rgba(175,250,211,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
      >
        <span className="material-symbols-outlined text-lg group-hover:rotate-12 transition-transform">calendar_today</span>
        {t('cta.btn1')}
      </button>
    </div>
  );
};

export default FloatingCTA;
