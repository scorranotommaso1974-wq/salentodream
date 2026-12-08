'use client';

import { Language } from '@/types/database';
import { t } from '@/lib/i18n';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const pillars = [
    { icon: '🤝', label: t(lang, 'pillar_1') },
    { icon: '🏛️', label: t(lang, 'pillar_2') },
    { icon: '🛡️', label: t(lang, 'pillar_3') },
    { icon: '📈', label: t(lang, 'pillar_4') },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden py-14 lg:py-20 border-b border-amber-100/60 bg-gradient-to-b from-salento-sand to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Polaroid Graphic */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="absolute -top-3 -right-3 w-20 h-8 bg-amber-200/70 rotate-12 rounded-sm pointer-events-none z-20" />
              <div className="bg-white p-4 pb-6 rounded-2xl polaroid-shadow border border-slate-100 -rotate-2 hover:rotate-0 transition-transform duration-300">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/images%20(8).jpg"
                  alt="Gallipoli aerial view"
                  className="w-full h-72 object-cover rounded-xl mb-4 shadow-inner bg-sky-100"
                />
                <div className="text-center">
                  <span className="font-serif italic text-lg text-salento-navy font-bold">
                    &ldquo;Same Studies, Different Views ♡&rdquo;
                  </span>
                  <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                    Salento, Southern Italy
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-salento-gold text-salento-dark px-4 py-2 rounded-xl font-extrabold text-sm shadow-md border-2 border-white rotate-3">
                ☀️ Zero-Stress Logistics
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <span>✨</span>
              <span>{t(lang, 'hero_badge')}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-salento-navy tracking-tight leading-tight">
              <span>{t(lang, 'hero_title_1')}</span>{' '}
              <span className="text-salento-blue font-serif italic font-normal">
                {t(lang, 'hero_title_2')}
              </span>{' '}
              <span>{t(lang, 'hero_title_3')}</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t(lang, 'hero_subtitle')}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {pillars.map((p) => (
                <div
                  key={p.label}
                  className="bg-white p-3.5 rounded-xl border border-slate-200/70 shadow-sm text-center hover:border-salento-blue/40 transition"
                >
                  <span className="text-xl">{p.icon}</span>
                  <p className="text-xs font-bold text-salento-navy mt-1">{p.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
