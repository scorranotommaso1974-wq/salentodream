'use client';

import { useState } from 'react';
import { Language } from '@/types/database';
import { t } from '@/lib/i18n';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [form, setForm] = useState({
    name: '',
    school: '',
    email: '',
    subject: 'New Erasmus+ VET Partnership',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ type: 'success', text: t(lang, 'contact_success') });
        setForm({
          name: '',
          school: '',
          email: '',
          subject: 'New Erasmus+ VET Partnership',
          message: '',
        });
      } else {
        setStatus({ type: 'error', text: data.error || 'Error sending message.' });
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-16 bg-white border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-salento-terra">
            {t(lang, 'contact_badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-salento-navy mt-1">
            {t(lang, 'contact_title')}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">{t(lang, 'contact_subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-salento-sand p-6 rounded-3xl border border-slate-200">
              <h3 className="text-lg font-bold text-salento-navy mb-4">Direct Contact Points</h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-salento-blue/10 text-salento-blue flex items-center justify-center shrink-0 text-lg">
                    📍
                  </div>
                  <div>
                    <p className="font-bold text-salento-navy">Operational Office</p>
                    <p className="text-xs text-slate-600">Sud Salento (Casarano & Gallipoli Hubs), Puglia, Italy</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-salento-blue/10 text-salento-blue flex items-center justify-center shrink-0 text-lg">
                    ✉️
                  </div>
                  <div>
                    <p className="font-bold text-salento-navy">Partnership & General Inquiries</p>
                    <a
                      href="mailto:info@salentodream.eu"
                      className="text-xs text-salento-blue font-semibold hover:underline"
                    >
                      info@salentodream.eu
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-salento-blue/10 text-salento-blue flex items-center justify-center shrink-0 text-lg">
                    📞
                  </div>
                  <div>
                    <p className="font-bold text-salento-navy">WhatsApp / Phone Support</p>
                    <p className="text-xs text-slate-600">+39 328 452 0450 (Mon - Fri, 9:00 - 18:00 CET)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-salento-gold/20 text-amber-800 flex items-center justify-center shrink-0 text-lg">
                    🇪🇺
                  </div>
                  <div>
                    <p className="font-bold text-salento-navy">Erasmus+ Official Identifiers</p>
                    <p className="text-xs text-slate-600">
                      OID: <span className="font-mono font-bold text-slate-800">E10XXXXXX</span> | PIC:{' '}
                      <span className="font-mono font-bold text-slate-800">XXXXXXXXX</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 text-xs text-amber-900 space-y-1.5">
              <p className="font-bold">⚡ Emergency & 24/7 Arrivals Support</p>
              <p className="text-slate-600 leading-relaxed">
                For confirmed incoming groups, a 24/7 emergency coordinator contact is assigned 7 days prior to travel.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-salento-navy mb-1">Send Us a Direct Message</h3>
            <p className="text-xs text-slate-500 mb-6">We typically reply within 24 business hours.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Institution / School
                  </label>
                  <input
                    type="text"
                    required
                    value={form.school}
                    onChange={(e) => setForm({ ...form, school: e.target.value })}
                    placeholder="School Name & Country"
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Your Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@domain.eu"
                  className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Subject / Inquiry Type
                </label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-3 text-sm bg-white focus:ring-2 focus:ring-salento-blue outline-none"
                >
                  <option value="New Erasmus+ VET Partnership">New Erasmus+ VET Partnership</option>
                  <option value="Staff Mobility / Course Inquiry">Staff Mobility / Course Inquiry</option>
                  <option value="Logistics, Housing & Transport">Logistics, Housing & Transport</option>
                  <option value="Other Information">Other Information</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Your Message</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we assist your mobility project in Salento?"
                  className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-salento-navy text-white text-sm font-bold rounded-xl hover:bg-salento-blue transition shadow-md disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Sending...' : t(lang, 'contact_send')}
              </button>
            </form>

            {status && (
              <div
                className={`mt-4 p-4 rounded-xl text-center text-xs font-bold border ${
                  status.type === 'success'
                    ? 'bg-green-100 text-green-900 border-green-200'
                    : 'bg-red-100 text-red-900 border-red-200'
                }`}
              >
                {status.text}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
