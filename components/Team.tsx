
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Team: React.FC = () => {
  const { t } = useLanguage();
  
  const teamImages = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC32yr--uWqGuRllBEbuNvfu0I8IF4YjrjwNS8lHXUUGOXwKhsyUaFqiKuOhyNehw2aC6l3GFp_7k3OFgfCkMZv4bKXb8pwQf9bbD_nQ90RjbgswOSa6MytImrOpCE_yhd9aWox9XUpzLrYx1TmJmIxnOAok5A1mY1bTocaFmK_caNIXJBDxkP8KrCuLShwzBpp_zfJHRG6QD748bM2kuPsrWWx78gKf-wTjmgLGlBQwWli1LOoyOkdKA7YFRXFMu0if02BJpPJZLh6",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDDZGAjm7pn-9Hwea3DVOAPNVzCSQYWzjxNonopothEczTMrwVksYGionFFHhY6EHTtP0HiuyEHAbFD7aRXTKSMG61xxqmzFQN4sPrNma3MEHdz3JTM4UzgzbAw8IYF8fTXeXoMFR1n-veMUMXBvKyTrP6R68J8pWGoYSQlgmwKrB7a8wdTYD3LLjHntjo1NXJSPOk-oIZhrtKr3lbZrq5Y2GXjg8AS3QWvQ0NQxdQ_LS3Va6AxqXp6T44zgCSA0oQDIAP3yjT41Vcm",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBRKJFQ67isOzZR67qdbrUSO4njagpaXrOD1Q4nLMXzDJ2egRjFwHS2n3A6kaEC3CFuyRzjiChkiLe5DUYOvbrJ_m0TjmfP9TwlXfCoTzlJmyJP5o86SaF-QBOoMBH6n336z2rDhFWrpS1GiodY3P6rqP3BH8EFswIZnLgN4iSxUkj5z_2VIeEWM_1m00tsRWVGmrXLxbtWRkJiYJ2smwGtamroFHe8a9YL_ZbSvkqxm-ddlvsz3rC0EafT8Sgh9kZ-zeyJY2QWEGIs"
  ];

  const members = t('team.members');

  return (
    <section id="team" className="w-full max-w-[1400px] px-6 md:px-12 py-12">
      <div className="flex flex-col items-center gap-4 mb-20">
        <span className="text-mint-accent text-[10px] font-bold uppercase tracking-[0.4em]">{t('team.tag')}</span>
        <h2 className="text-4xl md:text-5xl font-serif italic text-soft-oat text-center">{t('team.title')}</h2>
      </div>

      <div className="flex flex-col gap-12">
        {Array.isArray(members) && members.map((member, idx) => {
          const isReverse = idx % 2 !== 0;
          return (
            <div key={idx} className="group relative rounded-[2rem] bg-luxe-noir-lighter border border-border-subtle p-1 overflow-hidden transition-all duration-700 hover:border-mint-accent/30 hover:shadow-[0_0_50px_-20px_rgba(175,250,211,0.15)]">
              <div className="relative rounded-[1.8rem] bg-[#070c0c] overflow-hidden">
                <div className={`absolute top-0 ${isReverse ? 'left-0' : 'right-0'} w-[600px] h-[600px] bg-mint-accent/5 rounded-full blur-[120px] -translate-y-1/2 ${isReverse ? '-translate-x-1/2' : 'translate-x-1/2'} pointer-events-none transition-opacity duration-700 group-hover:opacity-100 opacity-50`}></div>
                
                <div className={`flex flex-col ${isReverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 lg:gap-0`}>
                  <div className="w-full lg:w-5/12 relative aspect-[4/5] lg:aspect-auto lg:h-[600px] overflow-hidden">
                    <div className={`absolute inset-0 z-10 bg-gradient-to-t from-[#070c0c] via-transparent to-transparent lg:bg-gradient-to-${isReverse ? 'l' : 'r'} lg:from-transparent lg:to-[#070c0c]`}></div>
                    <div className="w-full h-full bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-105 filter grayscale-[30%] group-hover:grayscale-0" style={{ backgroundImage: `url(${teamImages[idx]})` }}></div>
                  </div>

                  <div className={`w-full lg:w-7/12 p-8 lg:p-16 relative z-20 flex flex-col justify-center gap-8 ${isReverse ? 'lg:text-right' : ''}`}>
                    <div className={`flex flex-col ${isReverse ? 'lg:items-end' : ''}`}>
                      <div className="flex items-center gap-3 mb-4">
                        {!isReverse && <div className="h-px w-12 bg-mint-accent/50"></div>}
                        <span className="text-mint-accent text-xs font-bold uppercase tracking-[0.2em]">{member.category}</span>
                        {isReverse && <div className="h-px w-12 bg-mint-accent/50"></div>}
                      </div>
                      <h3 className="text-4xl md:text-5xl font-serif text-soft-oat mb-2">{member.name}</h3>
                      <p className="text-soft-oat-muted text-lg font-light tracking-wide italic font-serif">{member.role}</p>
                    </div>
                    
                    <p className={`text-soft-oat-muted/80 text-base leading-relaxed max-w-2xl font-light ${isReverse ? 'lg:ml-auto' : ''}`}>
                      {member.bio}
                    </p>

                    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/5 ${isReverse ? 'text-right' : ''}`}>
                      <div>
                        <p className="text-[10px] text-mint-accent/70 uppercase tracking-widest mb-1 font-bold">{t('team.objLabel')}</p>
                        <p className="text-soft-oat font-medium text-sm">{member.objective}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-mint-accent/70 uppercase tracking-widest mb-1 font-bold">{t('team.impactLabel')}</p>
                        <p className="text-soft-oat font-medium text-sm">{member.impact}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Team;
