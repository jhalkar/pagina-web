
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const WhatsAppProtocol: React.FC = () => {
  const { t } = useLanguage();
  const steps = t('whatsapp.steps');
  const icons = ["campaign", "filter_alt", "forum", "verified"];

  return (
    <div id="whatsapp-protocol" className="w-full flex flex-col items-center scroll-mt-24 py-20">
      {/* Tactical Header */}
      <div className="text-center mb-16 px-6 max-w-4xl">
        <div className="inline-flex items-center gap-2 text-mint-glow font-bold uppercase tracking-widest text-[10px] px-3 py-1 rounded bg-mint-glow/5 border border-mint-glow/20 mb-6">
          <span className="material-symbols-outlined text-sm">smartphone</span>
          <span>{t('whatsapp.tag')}</span>
        </div>
        <h2 className="text-3xl lg:text-5xl font-bold text-soft-oat leading-tight font-serif mb-6">
          {t('whatsapp.title')} <span className="text-soft-oat/50 italic">{t('whatsapp.titleItalic')}</span>
        </h2>
        <p className="text-soft-oat-muted text-lg leading-relaxed font-light">
          {t('whatsapp.desc')}
        </p>
      </div>

      {/* Grid of Tactical Steps */}
      <section className="relative z-10 px-6 lg:px-10 pb-20 w-full max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
          {Array.isArray(steps) && steps.map((s, idx) => (
            <div key={idx} className="group relative bg-luxe-noir-lighter border border-white/5 p-8 rounded-2xl flex flex-col items-start gap-6 h-full backdrop-blur-md transition-all duration-500 hover:border-mint-accent/30 hover:-translate-y-2">
              <div className="relative flex items-center justify-center size-16 rounded-2xl bg-luxe-noir border border-white/5 group-hover:border-mint-accent/50 group-hover:bg-mint-accent/10 transition-all duration-500">
                <span className="material-symbols-outlined text-3xl text-soft-oat-muted group-hover:text-mint-accent transition-colors relative z-10">{icons[idx]}</span>
              </div>
              <div>
                <h4 className="text-lg font-bold text-soft-oat mb-2 group-hover:text-mint-accent transition-colors">{s.t}</h4>
                <p className="text-soft-oat-muted text-[11px] leading-relaxed font-light">
                  {s.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Phone Simulation Section */}
      <section className="w-full max-w-[1400px] px-6 md:px-12 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Status Metrics */}
          <div className="grid grid-cols-1 gap-6">
            {[
              { label: t('whatsapp.status_val'), val: t('whatsapp.status_val_v'), icon: "payments" },
              { label: t('whatsapp.status_out'), val: t('whatsapp.status_out_v'), icon: "ads_click" },
              { label: t('whatsapp.status_meth'), val: t('whatsapp.status_meth_v'), icon: "chat" }
            ].map((item, i) => (
              <div key={i} className="group relative bg-luxe-noir-lighter rounded-2xl p-6 border border-white/5 hover:border-mint-accent/40 transition-all duration-500 flex items-center gap-6">
                <div className="size-12 rounded-xl bg-luxe-noir border border-white/5 flex items-center justify-center text-mint-accent group-hover:bg-mint-accent group-hover:text-luxe-noir transition-all shadow-[0_0_15px_rgba(175,250,211,0.1)]">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <div>
                  <p className="text-soft-oat-muted text-[10px] font-bold uppercase tracking-widest mb-0.5">{item.label}</p>
                  <p className="text-soft-oat text-xl font-bold tracking-tight">{item.val}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Chat Frame */}
          <div className="relative group perspective-1000 max-w-md mx-auto lg:max-w-none w-full">
            <div className="absolute -inset-4 bg-mint-accent/20 rounded-[3rem] blur-2xl opacity-10 group-hover:opacity-30 transition-opacity duration-700"></div>
            <div className="relative rounded-[2.5rem] bg-black border-[6px] border-luxe-noir-lighter shadow-2xl overflow-hidden aspect-[9/16] max-h-[600px] mx-auto transform transition-transform duration-500 group-hover:rotate-1 group-hover:scale-[1.01]">
              <div className="bg-luxe-noir-lighter/95 backdrop-blur px-5 pt-12 pb-3 border-b border-white/5 flex items-center gap-4 sticky top-0 z-10">
                <div className="relative">
                  <div className="size-10 rounded-full bg-gradient-to-br from-mint-accent to-mint-glow flex items-center justify-center text-luxe-noir font-bold text-sm">AC</div>
                  <div className="absolute bottom-0 right-0 size-2.5 bg-mint-glow border-2 border-luxe-noir rounded-full"></div>
                </div>
                <div className="flex-1">
                  <p className="text-soft-oat font-bold text-sm">{t('whatsapp.phone.label')}</p>
                  <p className="text-mint-accent text-xs font-medium">{t('whatsapp.phone.status')}</p>
                </div>
              </div>

              <div className="p-5 space-y-5 h-full bg-[#080f0e] flex flex-col relative overflow-y-auto">
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                <div className="relative z-10 flex flex-col gap-4 h-full pb-10">
                  <div className="flex justify-center"><span className="text-[10px] text-soft-oat/40 font-bold bg-luxe-noir/80 border border-white/5 px-3 py-1 rounded-full uppercase tracking-wider">{t('whatsapp.phone.today')}</span></div>
                  
                  <div className="self-start max-w-[85%]">
                    <div className="bg-luxe-noir-lighter rounded-2xl rounded-tl-sm p-4 border border-white/5 shadow-md">
                      <p className="text-soft-oat/80 text-xs leading-relaxed font-light">{t('whatsapp.phone.m1')}</p>
                    </div>
                    <span className="text-[10px] text-soft-oat/40 block mt-1.5 ml-1 uppercase">10:42 AM</span>
                  </div>

                  <div className="self-end max-w-[85%] flex flex-col items-end">
                    <div className="bg-[#0f2e28] rounded-2xl rounded-tr-sm p-4 border border-mint-accent/20 shadow-sm">
                      <p className="text-mint-accent text-xs leading-relaxed font-light">{t('whatsapp.phone.m2')}</p>
                    </div>
                    <span className="text-[10px] text-mint-accent/40 block mt-1.5 mr-1 flex items-center gap-1 uppercase">10:42 AM <span className="material-symbols-outlined text-[12px]">done_all</span></span>
                  </div>

                  <div className="self-start max-w-[85%]">
                    <div className="bg-luxe-noir-lighter rounded-2xl rounded-tl-sm p-4 border border-white/5 shadow-md">
                      <p className="text-soft-oat/80 text-xs leading-relaxed font-light">{t('whatsapp.phone.m3')}</p>
                    </div>
                    <span className="text-[10px] text-soft-oat/40 block mt-1.5 ml-1 uppercase">10:45 AM</span>
                  </div>

                  <div className="self-end max-w-[85%] flex flex-col items-end animate-pulse">
                    <div className="bg-gradient-to-br from-mint-accent to-mint-glow rounded-2xl rounded-tr-sm p-4 shadow-lg shadow-mint-accent/20 border border-white/10">
                      <p className="text-luxe-noir text-xs leading-relaxed font-bold italic font-serif">{t('whatsapp.phone.m4')}</p>
                    </div>
                    <span className="text-[10px] text-luxe-noir/60 block mt-1.5 mr-1 flex items-center gap-1 uppercase">10:48 AM <span className="material-symbols-outlined text-[12px]">done_all</span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhatsAppProtocol;
