'use client';

import { useState } from 'react';
import { Language } from '@/types/database';
import { ChevronDown, Plane, FileCheck2, Compass, Award } from 'lucide-react';

interface HowItWorksSectionProps {
  lang: Language;
}

const STEPS: Record<Language, { title: string; desc: string }[]> = {
  en: [
    { title: '1. Proposal & 48h Matching', desc: 'Select your host enterprise or staff course and submit your dates.' },
    { title: '2. Official Erasmus+ Docs', desc: 'We issue your Invitation Letter, Learning Agreement & Quality Commitment.' },
    { title: '3. Zero-Stress Logistics', desc: 'Airport transfers (Brindisi/Bari), housing, 24/7 tutor & cultural trips.' },
    { title: '4. Europass Certification', desc: 'Final evaluation, Europass Mobility document & official training certificate.' },
  ],
  it: [
    { title: '1. Richiesta & Matching 48h', desc: 'Scegli azienda ospitante o corso staff e invia le date preferite.' },
    { title: '2. Documenti Ufficiali', desc: "Emettiamo Lettera d'Invito, Learning Agreement e Quality Commitment." },
    { title: '3. Logistica Zero-Stress', desc: 'Transfer da Brindisi/Bari, alloggi selezionati, tutor 24/7 e gite culturali.' },
    { title: '4. Certificazione Europass', desc: 'Valutazione finale, Europass Mobility e attestato ufficiale di formazione.' },
  ],
  es: [
    { title: '1. Propuesta y Matching 48h', desc: 'Elige empresa de acogida o curso staff y envía tus fechas.' },
    { title: '2. Documentación Oficial', desc: 'Emitimos Carta de Invitación, Learning Agreement y Quality Commitment.' },
    { title: '3. Logística Sin Estrés', desc: 'Traslados (Brindisi/Bari), alojamiento, tutor 24/7 y visitas culturales.' },
    { title: '4. Certificación Europass', desc: 'Evaluación final, documento Europass Mobility y certificado oficial.' },
  ],
  de: [
    { title: '1. Anfrage & 48h-Matching', desc: 'Wählen Sie Partnerbetrieb oder Kurs und senden Sie Ihren Wunschtermin.' },
    { title: '2. Offizielle Dokumente', desc: 'Einladungsschreiben, Learning Agreement & Quality Commitment.' },
    { title: '3. Rundum-Logistik', desc: 'Flughafentransfer (Brindisi/Bari), Unterkunft, 24/7-Tutor & Kulturprogramm.' },
    { title: '4. Europass-Zertifikat', desc: 'Abschlussbewertung, Europass Mobilität & Teilnahmezertifikat.' },
  ],
  pt: [
    { title: '1. Proposta & Matching 48h', desc: 'Escolha empresa ou curso staff e envie as datas pretendidas.' },
    { title: '2. Documentos Oficiais', desc: 'Emitimos Carta de Convite, Learning Agreement e Quality Commitment.' },
    { title: '3. Logística Sem Stress', desc: 'Transfers (Brindisi/Bari), alojamento, tutor 24/7 e visitas culturais.' },
    { title: '4. Certificação Europass', desc: 'Avaliação final, documento Europass Mobility e certificado oficial.' },
  ],
};

const FAQS = [
  {
    q: 'Are your Staff Courses eligible for Erasmus+ KA121 & KA122 funding?',
    a: 'Yes! All our 5-day structured courses (AI, Inclusion, VR/XR, Simulated Enterprise) comply with Erasmus+ Quality Standards and include official Invitation Letters, Learning Agreements, and Europass Mobility certificates.',
  },
  {
    q: 'Which airports are closest to Casarano and Gallipoli?',
    a: 'Brindisi Airport (BDS) is ~75 minutes away and Bari Airport (BRI) is ~2 hours away. Salento Dream arranges private group transfers directly to your accommodation.',
  },
  {
    q: 'Can we combine VET student placements with Staff Job Shadowing?',
    a: 'Absolutely. Accompanying teachers can join our AI/Inclusion courses or Job Shadowing sessions in local partner schools while their students complete their enterprise traineeships.',
  },
];

export function HowItWorksSection({ lang }: HowItWorksSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const steps = STEPS[lang] || STEPS.en;
  const icons = [Compass, FileCheck2, Plane, Award];

  return (
    <section className="py-16 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* 4-Step Timeline */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase font-extrabold tracking-widest text-salento-terra">
              Erasmus+ Workflow
            </span>
            <h2 className="text-3xl font-extrabold text-salento-navy mt-1">
              {lang === 'it' ? 'Come Funziona la Mobilità con Noi' : 'How Your Mobility Works'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, idx) => {
              const Icon = icons[idx];
              return (
                <div
                  key={s.title}
                  className="bg-salento-sand rounded-2xl p-6 border border-slate-200 flex flex-col gap-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-salento-navy text-salento-gold flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-sm text-salento-navy">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick FAQ */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-xl font-extrabold text-salento-navy text-center mb-6">
            Erasmus+ Coordinator FAQ
          </h3>
          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="border border-slate-200 rounded-2xl overflow-hidden bg-salento-sand/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm text-salento-navy cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-salento-blue transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
