
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="w-full border-t border-border-subtle bg-luxe-noir py-16 relative mt-auto">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-16">
          <div className="flex flex-col gap-6 w-full md:w-1/2">
            <div className="flex items-center gap-3">
              <div className="size-6 text-mint-accent">
                <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z" fill="currentColor" fillRule="evenodd"></path>
                </svg>
              </div>
              <h2 className="text-soft-oat text-lg font-bold font-serif italic">Alfha Centauri</h2>
            </div>
            <p className="text-sm text-soft-oat-muted max-w-sm font-light leading-relaxed">
              {t('footer.desc')}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-12 md:gap-16">
            <div className="flex flex-col gap-4">
              <h4 className="text-soft-oat font-semibold text-sm tracking-wide uppercase text-[10px]">{t('nav.team').split(' ')[1] || 'Company'}</h4>
              <a href="#" className="text-soft-oat-muted hover:text-mint-accent text-xs transition-colors">{t('nav.methodology')}</a>
              <a href="#" className="text-soft-oat-muted hover:text-mint-accent text-xs transition-colors">Careers</a>
              <a href="#" className="text-soft-oat-muted hover:text-mint-accent text-xs transition-colors">Contact</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-soft-oat font-semibold text-sm tracking-wide uppercase text-[10px]">Legal</h4>
              <a href="#" className="text-soft-oat-muted hover:text-mint-accent text-xs transition-colors">{t('footer.legal.privacy')}</a>
              <a href="#" className="text-soft-oat-muted hover:text-mint-accent text-xs transition-colors">{t('footer.legal.terms')}</a>
            </div>
          </div>
        </div>

        {/* Sección de descargos de responsabilidad (Ads Compliance) */}
        <div className="border-t border-white/5 pt-10 flex flex-col gap-6 mb-10">
          <div className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl">
            <p className="text-[10px] text-soft-oat-muted/50 leading-relaxed font-light text-center max-w-5xl mx-auto italic uppercase tracking-wider mb-4">
              {t('footer.legal.disclaimer')}
            </p>
            <p className="text-[10px] text-soft-oat-muted/40 leading-relaxed font-light text-center max-w-5xl mx-auto uppercase tracking-tighter">
              {t('footer.legal.google')}
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
          <span className="text-soft-oat-muted/30 text-[10px] uppercase tracking-widest">{t('footer.copy')}</span>
          <div className="flex gap-4">
            <div className="size-8 rounded-full bg-white/5 hover:bg-mint-accent/10 hover:text-mint-accent flex items-center justify-center cursor-pointer transition-all text-soft-oat-muted">
              <span className="text-[10px] font-bold">Li</span>
            </div>
            <div className="size-8 rounded-full bg-white/5 hover:bg-mint-accent/10 hover:text-mint-accent flex items-center justify-center cursor-pointer transition-all text-soft-oat-muted">
              <span className="text-[10px] font-bold">X</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
