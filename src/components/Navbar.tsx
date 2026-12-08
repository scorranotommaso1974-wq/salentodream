'use client';

import Link from 'next/link';
import { Language } from '@/types/database';
import { t } from '@/lib/i18n';
import { ShieldCheck } from 'lucide-react';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
}

const LANGUAGES: { code: Language; flag: string; label: string }[] = [
  { code: 'en', flag: '🇬🇧', label: 'EN' },
  { code: 'it', flag: '🇮🇹', label: 'IT' },
  { code: 'es', flag: '🇪🇸', label: 'ES' },
  { code: 'de', flag: '🇩🇪', label: 'DE' },
  { code: 'pt', flag: '🇵🇹', label: 'PT' },
];

export function Navbar({ lang, setLang }: NavbarProps) {
  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand & Vector Logo */}
        <a href="#" className="flex items-center gap-3 group shrink-0">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-salento-blue via-sky-400 to-salento-gold p-0.5 shadow-md group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center p-2">
              <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="35" r="16" fill="#F4B23F" />
                <path d="M48 20L48 65L74 65C74 65 65 38 48 20Z" fill="#0097B2" />
                <path d="M44 32L44 65L28 65C28 65 34 45 44 32Z" fill="#183B56" />
                <path d="M18 69C32 66 68 66 82 69C76 83 24 83 18 69Z" fill="#183B56" />
                <path d="M12 79C24 75 76 75 88 79" stroke="#0097B2" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-salento-navy">SALENTO</span>
              <span className="font-serif italic font-bold text-xl text-salento-blue">DREAM</span>
            </div>
            <p className="text-[9px] uppercase tracking-widest font-bold text-salento-gold">
              Erasmus+ • Puglia • Quality Mobility
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold text-slate-600">
          <a href="#about" className="hover:text-salento-blue transition-colors">
            {t(lang, 'nav_about')}
          </a>
          <a href="#destinations" className="hover:text-salento-blue transition-colors">
            {t(lang, 'nav_destinations')}
          </a>
          <a href="#ols-hub" className="hover:text-salento-blue transition-colors">
            {t(lang, 'nav_ols')}
          </a>
          <a href="#contact" className="hover:text-salento-blue transition-colors">
            {t(lang, 'nav_contact')}
          </a>

          {/* 5-Language Switcher */}
          <div className="flex items-center gap-0.5 bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs font-bold">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={`px-2 py-1 rounded-xl transition-all cursor-pointer ${
                  lang === l.code
                    ? 'bg-white text-salento-navy shadow-sm'
                    : 'text-slate-500 hover:text-salento-navy'
                }`}
              >
                {l.flag} {l.label}
              </button>
            ))}
          </div>

          <a
            href="#portal"
            className="inline-flex items-center gap-2 bg-salento-navy text-white px-5 py-2.5 rounded-full hover:bg-salento-blue transition-all shadow-sm"
          >
            <span>🎯</span>
            <span>{t(lang, 'nav_portal')}</span>
          </a>

          <Link
            href="/admin"
            title="Coordinator Backoffice"
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-salento-navy border border-slate-200 px-3 py-2 rounded-full hover:bg-slate-50 transition"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t(lang, 'nav_admin')}</span>
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Language)}
            aria-label="Language"
            className="bg-slate-100 border border-slate-300 text-xs font-bold rounded-xl px-2 py-1.5 text-salento-navy outline-none"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.flag} {l.label}
              </option>
            ))}
          </select>
          <a
            href="#portal"
            className="bg-salento-navy text-white text-xs px-3.5 py-2 rounded-full font-bold"
          >
            Portal
          </a>
          <Link
            href="/admin"
            className="p-2 rounded-full border border-slate-200 text-slate-600"
            aria-label="Admin"
          >
            <ShieldCheck className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
