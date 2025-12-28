
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const LanguageSelector = ({ className = "" }: { className?: string }) => (
    <div className={`flex items-center gap-2 p-1 bg-white/5 rounded-full border border-white/10 ${className}`}>
      <button 
        onClick={() => setLanguage('es')}
        className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${language === 'es' ? 'bg-mint-accent text-luxe-noir shadow-lg shadow-mint-accent/20' : 'text-soft-oat-muted hover:text-soft-oat'}`}
      >
        ES
      </button>
      <button 
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${language === 'en' ? 'bg-mint-accent text-luxe-noir shadow-lg shadow-mint-accent/20' : 'text-soft-oat-muted hover:text-soft-oat'}`}
      >
        EN
      </button>
    </div>
  );

  return (
    <header className={`fixed top-0 z-[100] w-full border-b transition-all duration-500 ${scrolled || isMenuOpen ? 'bg-luxe-noir/90 backdrop-blur-xl border-glass-border py-3' : 'bg-transparent border-transparent py-5'}`}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer z-[110]">
          <div className="size-8 text-mint-accent group-hover:text-white transition-colors duration-300">
            <svg className="w-full h-full drop-shadow-[0_0_8px_rgba(175,250,211,0.6)]" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z" fill="currentColor" fillRule="evenodd"></path>
            </svg>
          </div>
          <span className="text-soft-oat text-xl font-bold tracking-tight font-serif italic">Alfha Centauri</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <LanguageSelector />

          <button className="relative group overflow-hidden rounded-full border border-mint-accent/30 px-6 py-2 transition-all hover:border-mint-accent hover:shadow-[0_0_20px_rgba(175,250,211,0.2)]">
            <div className="absolute inset-0 bg-mint-accent/10 translate-y-full transition-transform duration-300 group-hover:translate-y-0"></div>
            <span className="relative text-xs font-semibold text-soft-oat tracking-wider uppercase group-hover:text-white">{t('nav.cta')}</span>
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden z-[110]">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-soft-oat p-2 transition-transform active:scale-90"
          >
            <span className="material-symbols-outlined text-3xl">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-luxe-noir transition-all duration-500 md:hidden flex flex-col items-center justify-center p-8 gap-8 ${isMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-[20%] left-[-10%] w-[60%] h-[40%] rounded-full bg-mint-accent/10 blur-[100px]"></div>
          <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[40%] rounded-full bg-mint-glow/5 blur-[100px]"></div>
        </div>

        <div className="flex flex-col items-center gap-6 w-full">
          <p className="text-[10px] uppercase tracking-[0.3em] text-soft-oat-muted font-bold">Select Language</p>
          <LanguageSelector className="scale-125" />
        </div>

        <button className="w-full max-w-xs py-5 rounded-full bg-mint-accent text-luxe-noir font-bold text-lg shadow-[0_0_30px_rgba(175,250,211,0.2)]">
          {t('nav.cta')}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
