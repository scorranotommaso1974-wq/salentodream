'use client';

import { Language } from '@/types/database';
import { Sparkles, Handshake, FileCheck2, GraduationCap, ArrowRight } from 'lucide-react';

interface CoDesignSectionProps {
  lang: Language;
}

const COPY: Record<
  Language,
  {
    badge: string;
    title: string;
    subtitle: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
    cta: string;
    note: string;
  }
> = {
  en: {
    badge: 'Erasmus+ 2027 Calls • Newcomer Schools & Co-Design',
    title: 'Never Written an Erasmus+ Project? We Co-Design It With You.',
    subtitle:
      'In partnership with accredited Italian co-design and organizational support entities, we guide newcomer schools from project writing (KA122, KA210, European School Alliances 2027) through full implementation and reporting.',
    card1Title: 'AI & Digital Literacy Projects',
    card1Desc:
      'Turnkey KA122 & KA210 proposals aligned with the EU Education & Skills Package 2026–2030, EU-OECD AI Literacy, and safe digital classrooms.',
    card2Title: 'End-to-End Co-Design & Admin Support',
    card2Desc:
      'From needs analysis and grant writing to partner matching, Mobility Tool setup, and financial reporting—led by experienced school coordinators.',
    card3Title: 'European School Alliances & VET',
    card3Desc:
      'Build long-term transnational partnerships focused on basic skills, teacher wellbeing, school leadership, and modernized VET placements.',
    cta: 'Book a Free 2027 Feasibility Call',
    note: 'Ideal for Italian & EU schools applying to Erasmus+ for the first time.',
  },
  it: {
    badge: 'Bandi Erasmus+ 2027 • Scuole Newcomer & Coprogettazione',
    title: 'Non hai mai scritto un progetto Erasmus+? Lo coprogettiamo insieme.',
    subtitle:
      'In collaborazione con enti accreditati di coprogettazione e supporto organizzativo, accompagniamo le scuole senza esperienza Erasmus+ dalla scrittura della candidatura (KA122, KA210, Alleanze Europee 2027) fino alla gestione e rendicontazione.',
    card1Title: 'Progetti su IA & Alfabetizzazione Digitale',
    card1Desc:
      'Proposte chiavi in mano allineate al Pacchetto UE Istruzione e Competenze 2026–2030, certificazione AI Literacy UE-OCSE e sicurezza digitale.',
    card2Title: 'Coprogettazione & Supporto Amministrativo',
    card2Desc:
      'Dall’analisi dei bisogni e stesura del formulario fino a partenariati, Mobility Tool e rendicontazione, con esperti di gestione scolastica e bandi.',
    card3Title: 'Alleanze Europee tra Scuole & IFP',
    card3Desc:
      'Partenariati internazionali su competenze di base, leadership digitale, benessere docenti e mobilità IFP/VET di qualità.',
    cta: 'Richiedi una Call Gratuita di Fattibilità 2027',
    note: 'Ideale per istituti scolastici alla prima esperienza Erasmus+ (Newcomers).',
  },
  es: {
    badge: 'Convocatorias Erasmus+ 2027 • Centros Newcomer y Codiseño',
    title: '¿Primera vez con Erasmus+? Codiseñamos tu proyecto contigo.',
    subtitle:
      'Junto con socios acreditados de codiseño y apoyo organizativo, acompañamos a centros educativos desde la redacción (KA122, KA210, Alianzas 2027) hasta la gestión final.',
    card1Title: 'Proyectos de IA y Competencia Digital',
    card1Desc:
      'Propuestas alineadas con el Paquete Europeo de Educación y Competencias 2026–2030 y el marco UE-OCDE de alfabetización en IA.',
    card2Title: 'Codiseño y Gestión Integral',
    card2Desc:
      'Redacción de candidaturas, búsqueda de socios, Mobility Tool y justificación económica con expertos en gestión escolar.',
    card3Title: 'Alianzas Escolares Europeas y FP',
    card3Desc:
      'Asociaciones a largo plazo en competencias básicas, liderazgo digital, bienestar docente y movilidad de FP.',
    cta: 'Solicitar Llamada Gratuita de Viabilidad 2027',
    note: 'Ideal para centros educativos que solicitan Erasmus+ por primera vez.',
  },
  de: {
    badge: 'Erasmus+ 2027 • Newcomer-Schulen & Co-Design',
    title: 'Noch nie ein Erasmus+ Projekt geschrieben? Wir entwickeln es gemeinsam.',
    subtitle:
      'Gemeinsam mit akkreditierten Co-Design-Partnern begleiten wir Schulen von der Antragstellung (KA122, KA210, Schulallianzen 2027) bis zur Abrechnung.',
    card1Title: 'KI- & Digitalbildungsprojekte',
    card1Desc:
      'Anträge im Einklang mit dem EU-Bildungspaket 2026–2030, EU-OECD AI Literacy und sicherer digitaler Bildung.',
    card2Title: 'Rundum-Co-Design & Verwaltung',
    card2Desc:
      'Von der Bedarfsanalyse über das Antragsschreiben bis zu Partnervermittlung, Mobility Tool und Berichtswesen.',
    card3Title: 'Europäische Schulallianzen & VET',
    card3Desc:
      'Langfristige Partnerschaften für Basiskompetenzen, Schulleitung, Lehrkräftegesundheit und Berufsbildung.',
    cta: 'Kostenloses Erstgespräch für 2027 anfragen',
    note: 'Ideal für Schulen ohne bisherige Erasmus+ Erfahrung.',
  },
  pt: {
    badge: 'Candidaturas Erasmus+ 2027 • Escolas Newcomer & Codesign',
    title: 'Nunca escreveu um projeto Erasmus+? Codesenhamos consigo.',
    subtitle:
      'Em parceria com entidades acreditadas de codesign e apoio organizativo, acompanhamos escolas desde a candidatura (KA122, KA210, Alianças 2027) até ao relatório final.',
    card1Title: 'Projetos de IA e Literacia Digital',
    card1Desc:
      'Propostas alinhadas com o Pacote Europeu de Educação e Competências 2026–2030 e o quadro UE-OCDE de IA.',
    card2Title: 'Codesign e Apoio Administrativo',
    card2Desc:
      'Redação de candidaturas, parcerias europeias, Mobility Tool e gestão financeira com especialistas escolares.',
    card3Title: 'Alianças Europeias de Escolas & EFP',
    card3Desc:
      'Parcerias de longo prazo em competências básicas, liderança escolar, bem-estar docente e mobilidade EFP.',
    cta: 'Agendar Chamada Gratuita de Viabilidade 2027',
    note: 'Ideal para escolas na sua primeira candidatura Erasmus+.',
  },
};

export function CoDesignSection({ lang }: CoDesignSectionProps) {
  const c = COPY[lang] || COPY.en;

  return (
    <section id="codesign" className="py-16 bg-salento-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase font-extrabold tracking-widest text-salento-gold">
            <Sparkles className="w-3.5 h-3.5" /> {c.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">{c.title}</h2>
          <p className="text-slate-300 text-sm sm:text-base">{c.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-salento-gold/20 text-salento-gold flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold">{c.card1Title}</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{c.card1Desc}</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-sky-400/20 text-sky-300 flex items-center justify-center">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold">{c.card2Title}</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{c.card2Desc}</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center">
              <Handshake className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold">{c.card3Title}</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{c.card3Desc}</p>
          </div>
        </div>

        <div className="text-center space-y-2">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-salento-gold text-salento-dark font-extrabold text-sm px-6 py-3.5 rounded-2xl hover:bg-yellow-400 transition shadow-lg"
          >
            <GraduationCap className="w-4 h-4" />
            {c.cta}
            <ArrowRight className="w-4 h-4" />
          </a>
          <p className="text-xs text-slate-400">{c.note}</p>
        </div>
      </div>
    </section>
  );
}
