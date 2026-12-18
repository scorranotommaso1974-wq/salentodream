'use client';

import { useState, useEffect } from 'react';
import { Language } from '@/types/database';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { DestinationsSection } from '@/components/DestinationsSection';
import { OlsHubSection } from '@/components/OlsHubSection';
import { TrainerAndLabsSection } from '@/components/TrainerAndLabsSection';
import { CoDesignSection } from '@/components/CoDesignSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { MobilityPortal } from '@/components/MobilityPortal';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('salento_lang') as Language | null;
    if (saved && ['en', 'it', 'es', 'de', 'pt'].includes(saved)) {
      setLangState(saved);
    }
  }, []);

  function setLang(l: Language) {
    setLangState(l);
    localStorage.setItem('salento_lang', l);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar lang={lang} setLang={setLang} />
      <main className="flex-1">
        <HeroSection lang={lang} />
        <DestinationsSection lang={lang} />
        <TrainerAndLabsSection lang={lang} />
        <CoDesignSection lang={lang} />
        <OlsHubSection lang={lang} />
        <MobilityPortal lang={lang} />
        <HowItWorksSection lang={lang} />
        <ContactSection lang={lang} />
      </main>
      <Footer />
    </div>
  );
}
