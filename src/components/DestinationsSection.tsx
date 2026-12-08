'use client';

import { Language } from '@/types/database';
import { t } from '@/lib/i18n';

interface DestinationsSectionProps {
  lang: Language;
}

export function DestinationsSection({ lang }: DestinationsSectionProps) {
  return (
    <section id="destinations" className="py-16 bg-white border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase font-extrabold tracking-widest text-salento-terra">
            {t(lang, 'dest_badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-salento-navy mt-1">
            {t(lang, 'dest_title')}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">{t(lang, 'dest_subtitle')}</p>
        </div>

        <div className="space-y-10">
          {/* CARD 1: CASARANO */}
          <div className="bg-salento-sand rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[260px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/images%20(9).jpg"
                  alt="Casarano panorama"
                  className="w-full h-full object-cover bg-amber-100"
                />
                <div className="absolute bottom-4 left-4 bg-salento-navy/90 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
                  📍 Casarano Hub
                </div>
              </div>

              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-2xl font-extrabold text-salento-navy">Casarano</h3>
                    <span className="text-xs bg-sky-100 text-sky-800 px-3 py-1 rounded-full font-bold">
                      IT, Crafts & Agri-Food
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">
                    {t(lang, 'casarano_sub')}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-3">
                    {t(lang, 'casarano_desc')}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5 text-xs font-semibold text-slate-600">
                    <span className="bg-white px-2.5 py-1 rounded-md border border-slate-200">
                      🌿 Agroalimentare & Olio DOP
                    </span>
                    <span className="bg-white px-2.5 py-1 rounded-md border border-slate-200">
                      💻 Tech & Digital Lab
                    </span>
                  </div>
                  <a
                    href="https://maps.app.goo.gl/ruuCrXqdP56iFHTb8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-salento-blue hover:text-salento-navy transition pt-1"
                  >
                    <span>{t(lang, 'open_maps')}</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-3 min-h-[220px] bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200 relative">
                <iframe
                  className="w-full h-full min-h-[220px]"
                  loading="lazy"
                  src="https://maps.google.com/maps?q=Casarano%20LE,%20Italy&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  title="Mappa di Casarano"
                />
              </div>
            </div>
          </div>

          {/* CARD 2: GALLIPOLI */}
          <div className="bg-salento-sand rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[260px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/images%20(8).jpg"
                  alt="Gallipoli historic center"
                  className="w-full h-full object-cover bg-sky-100"
                />
                <div className="absolute bottom-4 left-4 bg-salento-navy/90 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
                  🌊 Gallipoli Coastal Hub
                </div>
              </div>

              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-2xl font-extrabold text-salento-navy">Gallipoli</h3>
                    <span className="text-xs bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-bold">
                      Hospitality & Tourism
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">
                    {t(lang, 'gallipoli_sub')}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-3">
                    {t(lang, 'gallipoli_desc')}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5 text-xs font-semibold text-slate-600">
                    <span className="bg-white px-2.5 py-1 rounded-md border border-slate-200">
                      🏨 Hotellerie & Resort
                    </span>
                    <span className="bg-white px-2.5 py-1 rounded-md border border-slate-200">
                      ⛵ Servizi Turistici & Nautici
                    </span>
                  </div>
                  <a
                    href="https://www.google.com/maps/place/Gallipoli+LE/@40.054606,17.9736537,14z"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-salento-blue hover:text-salento-navy transition pt-1"
                  >
                    <span>{t(lang, 'open_maps')}</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-3 min-h-[220px] bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200 relative">
                <iframe
                  className="w-full h-full min-h-[220px]"
                  loading="lazy"
                  src="https://maps.google.com/maps?q=Gallipoli%20LE,%20Italy&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  title="Mappa di Gallipoli"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
