'use client';

import { Language } from '@/types/database';
import { t } from '@/lib/i18n';

interface OlsHubSectionProps {
  lang: Language;
}

export function OlsHubSection({ lang }: OlsHubSectionProps) {
  return (
    <section id="ols-hub" className="py-14 bg-gradient-to-r from-salento-navy to-salento-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/10 rounded-3xl p-6 sm:p-10 border border-white/10 backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 bg-salento-gold/20 text-salento-gold px-3.5 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
                <span>🇮🇹</span> Online Language Support (OLS)
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {t(lang, 'ols_title')}
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {t(lang, 'ols_desc')}
              </p>
              <div className="flex flex-wrap gap-4 pt-2 items-center">
                <a
                  href="https://academy.europa.eu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-salento-gold text-salento-dark font-extrabold text-sm px-6 py-3 rounded-full hover:bg-yellow-400 transition shadow-lg"
                >
                  <span>{t(lang, 'ols_cta')}</span>
                  <span>↗</span>
                </a>
                <span className="text-xs text-slate-300">{t(lang, 'ols_note')}</span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white/5 rounded-2xl p-5 border border-white/10 text-xs space-y-2.5">
              <p className="font-bold text-salento-gold uppercase tracking-wider">
                {t(lang, 'ols_levels_title')}
              </p>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>Hospitality & Front Desk:</span>
                <span className="font-bold">A2 - B1 Italian</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>IT & Software Development:</span>
                <span className="font-bold">B1 English + A1 Italian</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>Agri-Food & Crafts:</span>
                <span className="font-bold">A1 - A2 Italian</span>
              </div>
              <p className="text-[11px] text-slate-300 pt-1">{t(lang, 'ols_footer_note')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
