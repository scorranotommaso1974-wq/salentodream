'use client';

import { Language } from '@/types/database';
import { Award, Cpu, Globe, ExternalLink, Glasses, Calculator, Sparkles, ShieldCheck } from 'lucide-react';

interface TrainerAndLabsSectionProps {
  lang: Language;
}

const COPY: Record<
  Language,
  {
    badge: string;
    title: string;
    subtitle: string;
    role: string;
    bio: string;
    labsTitle: string;
    labsSub: string;
    contaDesc: string;
    hotelDesc: string;
    openApp: string;
    ctaCourse: string;
  }
> = {
  en: {
    badge: 'Academic Leadership & EdTech Innovation',
    title: 'Meet Our Lead Trainer & Proprietary Digital Labs',
    subtitle:
      'Hands-on Erasmus+ Staff Training led by an active Italian VET educator, combining Generative AI, Inclusion, VR/XR, and Simulated Enterprise software.',
    role: 'Lead Trainer & Erasmus+ VET Coordinator • Business & Economics Educator',
    bio: 'Google Certified Trainer, PNRR 5.0 Digital Innovation Trainer, and Erasmus+ KA122-VET Coordinator. Trained internationally in AI in Education (Tallinn TCA & Brussels MASK), Inclusive Teaching (BES/DSA), and VR/XR Storytelling. Fluent in English (C1).',
    labsTitle: 'Our Proprietary EdTech Labs (Used in Staff & VET Training)',
    labsSub: 'Real GDPR Privacy-by-Design web applications developed in Salento for vocational classrooms.',
    contaDesc:
      'Interactive didactic accounting & business administration platform for Simulated Enterprises (IFS), enabling students to master bookkeeping, invoicing, and financial reporting.',
    hotelDesc:
      'Privacy-by-Design educational Hotel PMS integrated with Meta Quest VR Tours (IT/EN/ES), ThingLink interactive hotspots, and a 6-room Hospitality Escape Room.',
    openApp: 'Explore ContaScuola',
    ctaCourse: 'Book a Staff Course on these tools ↓',
  },
  it: {
    badge: 'Leadership Formativa & Innovazione EdTech',
    title: 'Il Lead Trainer & i Nostri Laboratori Digitali Proprietari',
    subtitle:
      'Formazione Erasmus+ Staff pratica e laboratoriale su Intelligenza Artificiale, Inclusione, VR/XR e Impresa Formativa Simulata.',
    role: 'Lead Trainer & Coordinatore Erasmus+ VET • Docente di Economia Aziendale (A-45)',
    bio: 'Google Certified Trainer, Formatore PNRR Formazione 5.0 e Progettista/Coordinatore Erasmus+ KA122-VET. Formato a livello internazionale su AI in Education (Tallinn TCA e Bruxelles MASK), Didattica Inclusiva (BES/DSA) e VR/XR. Inglese C1.',
    labsTitle: 'I Nostri Laboratori EdTech Proprietari (Usati nei Corsi Staff e VET)',
    labsSub: 'Applicazioni web didattiche GDPR Privacy-by-Design sviluppate nel Salento per le scuole professionali.',
    contaDesc:
      'Piattaforma didattica interattiva di contabilità aziendale e Impresa Formativa Simulata (IFS) per esercitarsi su partita doppia, fatturazione e bilancio.',
    hotelDesc:
      'Gestionale alberghiero didattico (PMS) Privacy-by-Design integrato con Tour VR Meta Quest (IT/EN/ES), Tour ThingLink con Avatar parlanti ed Escape Room in 6 ambienti.',
    openApp: 'Apri ContaScuola',
    ctaCourse: 'Prenota un Corso Staff su questi strumenti ↓',
  },
  es: {
    badge: 'Liderazgo Formativo e Innovación EdTech',
    title: 'Nuestro Formador Principal y Laboratorios Digitales',
    subtitle:
      'Formación práctica Erasmus+ Staff en Inteligencia Artificial, Inclusión, VR/XR y software de Empresa Simulada.',
    role: 'Formador Principal y Coordinador Erasmus+ VET • Docente de Economía',
    bio: 'Google Certified Trainer, Formador PNRR 5.0 y Coordinador Erasmus+ KA122-VET. Formación internacional en IA en Educación (Tallin y Bruselas), Inclusión (NEE) y VR/XR. Inglés C1.',
    labsTitle: 'Nuestros Laboratorios EdTech Propios',
    labsSub: 'Aplicaciones web educativas GDPR Privacy-by-Design desarrolladas en Salento.',
    contaDesc:
      'Plataforma interactiva de contabilidad educativa y Empresa Simulada para practicar facturación y gestión financiera.',
    hotelDesc:
      'Simulador PMS hotelero educativo Privacy-by-Design con Tours VR Meta Quest (IT/EN/ES), ThingLink y Escape Room de 6 salas.',
    openApp: 'Explorar ContaScuola',
    ctaCourse: 'Reservar un Curso Staff ↓',
  },
  de: {
    badge: 'Didaktische Leitung & EdTech-Innovation',
    title: 'Unser Lead Trainer & Eigene Digitale Lernlabore',
    subtitle:
      'Praxisnahe Erasmus+ Personalmobilität zu Generativer KI, Inklusion, VR/XR und Übungsfirmen-Software.',
    role: 'Lead Trainer & Erasmus+ VET-Koordinator • Wirtschaftspädagoge',
    bio: 'Google Certified Trainer, PNRR 5.0 Digital-Trainer und Erasmus+ KA122-VET-Koordinator. Internationale KI-Fortbildungen (Tallinn & Brüssel), Inklusion und VR/XR. Englisch C1.',
    labsTitle: 'Unsere Eigenen EdTech-Labore',
    labsSub: 'DSGVO-konforme Privacy-by-Design Web-Apps aus dem Salento für Berufsschulen.',
    contaDesc:
      'Interaktive Lernplattform für Buchhaltung und Übungsfirmen (IFS) zur praxisnahen kaufmännischen Ausbildung.',
    hotelDesc:
      'Didaktisches Hotel-PMS (Privacy-by-Design) mit Meta Quest VR-Touren (IT/EN/ES), ThingLink und 6-Raum-Escape-Room.',
    openApp: 'ContaScuola ansehen',
    ctaCourse: 'Staff-Kurs dazu anfragen ↓',
  },
  pt: {
    badge: 'Liderança Formativa & Inovação EdTech',
    title: 'O Nosso Formador Principal e Laboratórios Digitais',
    subtitle:
      'Formação prática Erasmus+ Staff em Inteligência Artificial, Inclusão, VR/XR e software de Empresa Simulada.',
    role: 'Lead Trainer & Coordenador Erasmus+ VET • Docente de Economia',
    bio: 'Google Certified Trainer, Formador PNRR 5.0 e Coordenador Erasmus+ KA122-VET. Formação internacional em IA na Educação (Tallinn & Bruxelas), Inclusão e VR/XR. Inglês C1.',
    labsTitle: 'Os Nossos Laboratórios EdTech Próprios',
    labsSub: 'Aplicações web educativas RGPD Privacy-by-Design desenvolvidas no Salento.',
    contaDesc:
      'Plataforma interativa de contabilidade educativa e Empresa Simulada para prática financeira em sala de aula.',
    hotelDesc:
      'PMS hoteleiro educativo Privacy-by-Design com Tours VR Meta Quest (IT/EN/ES), ThingLink e Escape Room de 6 salas.',
    openApp: 'Explorar ContaScuola',
    ctaCourse: 'Reservar Curso Staff ↓',
  },
};

export function TrainerAndLabsSection({ lang }: TrainerAndLabsSectionProps) {
  const c = COPY[lang] || COPY.en;

  return (
    <section id="innovation" className="py-16 bg-salento-sand border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs uppercase font-extrabold tracking-widest text-salento-blue">
            {c.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-salento-navy mt-1">{c.title}</h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">{c.subtitle}</p>
        </div>

        {/* Lead Trainer Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-salento-navy via-salento-blue to-salento-gold p-1 shadow-lg">
                <div className="w-full h-full rounded-full bg-salento-navy text-white flex items-center justify-center font-serif italic text-3xl font-bold">
                  TS
                </div>
              </div>
              <h3 className="text-xl font-extrabold text-salento-navy mt-4">Tommaso Scorrano</h3>
              <p className="text-xs font-bold text-salento-blue mt-1">{c.role}</p>
              <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                <span className="text-[10px] font-bold uppercase bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full">
                  Google Certified Trainer
                </span>
                <span className="text-[10px] font-bold uppercase bg-sky-100 text-sky-900 px-2.5 py-1 rounded-full">
                  English C1
                </span>
                <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-full">
                  Erasmus+ KA122
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{c.bio}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-salento-sand p-4 rounded-2xl border border-slate-200/80">
                  <Cpu className="w-5 h-5 text-salento-blue mb-1.5" />
                  <p className="text-xs font-extrabold text-salento-navy">AI & VR/XR in Education</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Tallinn TCA, Brussels MASK & PNRR 5.0 Labs
                  </p>
                </div>
                <div className="bg-salento-sand p-4 rounded-2xl border border-slate-200/80">
                  <Award className="w-5 h-5 text-salento-gold mb-1.5" />
                  <p className="text-xs font-extrabold text-salento-navy">Inclusion & UDL</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Assistive Tech, BES/DSA & Personalized Pathways
                  </p>
                </div>
                <div className="bg-salento-sand p-4 rounded-2xl border border-slate-200/80">
                  <Globe className="w-5 h-5 text-salento-terra mb-1.5" />
                  <p className="text-xs font-extrabold text-salento-navy">EU Mobility Track Record</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Madrid, London, Berlin, Tallinn & Brussels
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Proprietary EdTech Labs */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-salento-navy">{c.labsTitle}</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">{c.labsSub}</p>
            </div>
            <a
              href="#portal"
              className="text-xs font-extrabold text-salento-blue hover:text-salento-navy transition"
            >
              {c.ctaCourse}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* ContaScuola */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-salento-navy text-white flex items-center justify-center">
                    <Calculator className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" /> GDPR Privacy-by-Design
                  </span>
                </div>
                <h4 className="text-xl font-extrabold text-salento-navy">ContaScuola App</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{c.contaDesc}</p>
                <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-semibold text-slate-600">
                  <span className="bg-slate-100 px-2.5 py-1 rounded-md">📊 Double-Entry Accounting</span>
                  <span className="bg-slate-100 px-2.5 py-1 rounded-md">🏢 Simulated Enterprise</span>
                </div>
              </div>
              <a
                href="https://contascuola-app.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-salento-navy text-white text-xs font-extrabold px-5 py-3 rounded-xl hover:bg-salento-blue transition"
              >
                <span>{c.openApp}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* HotelScuola PMS */}
            <div className="bg-gradient-to-br from-salento-navy to-salento-dark text-white rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-salento-gold text-salento-dark flex items-center justify-center">
                    <Glasses className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase bg-white/15 text-salento-gold px-3 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5" /> VR + Gamification
                  </span>
                </div>
                <h4 className="text-xl font-extrabold">HotelScuola PMS</h4>
                <p className="text-sm text-slate-200 leading-relaxed">{c.hotelDesc}</p>
                <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-semibold text-slate-200">
                  <span className="bg-white/10 px-2.5 py-1 rounded-md">🥽 Meta Quest VR (IT/EN/ES)</span>
                  <span className="bg-white/10 px-2.5 py-1 rounded-md">🔐 6-Room Escape Room</span>
                  <span className="bg-white/10 px-2.5 py-1 rounded-md">🏨 Live Resort Simulator</span>
                </div>
              </div>
              <a
                href="#portal"
                className="inline-flex items-center justify-center gap-2 bg-salento-gold text-salento-dark text-xs font-extrabold px-5 py-3 rounded-xl hover:bg-yellow-400 transition"
              >
                <span>{c.ctaCourse}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
