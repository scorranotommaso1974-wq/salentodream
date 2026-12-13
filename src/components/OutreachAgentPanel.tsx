'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  ArrivalBatch,
  ArrivalStudent,
  CompanyOutreach,
  OutreachStatus,
} from '@/types/database';
import {
  Send,
  Plus,
  MessageSquareReply,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
  Sparkles,
  Building2,
} from 'lucide-react';

const OUTREACH_BADGE: Record<OutreachStatus, { label: string; cls: string }> = {
  draft: { label: 'Bozza', cls: 'bg-slate-100 text-slate-700' },
  sent: { label: 'Email inviata', cls: 'bg-sky-100 text-sky-900' },
  replied_available: { label: 'Disponibile', cls: 'bg-emerald-100 text-emerald-900' },
  replied_unavailable: { label: 'Non disponibile', cls: 'bg-rose-100 text-rose-900' },
  needs_info: { label: 'Richiede info', cls: 'bg-amber-100 text-amber-900' },
  confirmed: { label: 'Confermata', cls: 'bg-green-200 text-green-950' },
};

export default function OutreachAgentPanel({ adminPin }: { adminPin: string }) {
  const [batches, setBatches] = useState<ArrivalBatch[]>([]);
  const [students, setStudents] = useState<ArrivalStudent[]>([]);
  const [outreach, setOutreach] = useState<CompanyOutreach[]>([]);
  const [selectedBatchId, setSelectedBatchId] = useState<number | 'all'>('all');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string>('');

  // Inline edits per outreach id
  const [emailEdits, setEmailEdits] = useState<Record<number, string>>({});
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [replyBoxId, setReplyBoxId] = useState<number | null>(null);
  const [replyInput, setReplyInput] = useState('');

  // New company form
  const [showNewForm, setShowNewForm] = useState(false);
  const [newCompany, setNewCompany] = useState({
    batch_id: 1,
    company_name: '',
    company_email: '',
    company_phone: '',
    company_location: 'Gallipoli (LE)',
    profile: 'Technician in Microcomputer Systems and Networks',
    trainees_requested: 1,
    has_minors: false,
  });

  const loadOutreach = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/outreach', {
        headers: { 'x-admin-pin': adminPin },
      });
      if (!res.ok) return;
      const data = await res.json();
      setBatches(data.batches || []);
      setStudents(data.students || []);
      setOutreach(data.outreach || []);
    } finally {
      setLoading(false);
    }
  }, [adminPin]);

  useEffect(() => {
    loadOutreach();
  }, [loadOutreach]);

  async function handleSendEmail(item: CompanyOutreach, isFollowup = false, customBody?: string) {
    setFeedback('');
    const targetEmail = (emailEdits[item.id] ?? item.company_email ?? '').trim();
    if (!targetEmail) {
      setFeedback(`Inserisci prima un indirizzo email per ${item.company_name}.`);
      return;
    }

    const res = await fetch('/api/outreach/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': adminPin,
      },
      body: JSON.stringify({
        id: item.id,
        company_email: targetEmail,
        subject: isFollowup ? `Re: ${item.subject}` : item.subject,
        body_sent: customBody || item.body_sent,
        is_followup: isFollowup,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback(data.error || 'Errore durante invio email.');
      return;
    }

    setFeedback(
      data.sent
        ? `Email inviata a ${targetEmail} (Reply-To: ${data.replyTo}).`
        : `Modalità demo/log (configura RESEND_API_KEY su Vercel per invio reale): registrato invio per ${targetEmail}.`
    );
    loadOutreach();
  }

  async function handleLogReply(item: CompanyOutreach) {
    if (!replyInput.trim()) return;
    const res = await fetch('/api/outreach', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': adminPin,
      },
      body: JSON.stringify({
        id: item.id,
        reply_text: replyInput,
        reply_from: item.company_email || item.company_name,
      }),
    });
    if (res.ok) {
      setReplyInput('');
      setReplyBoxId(null);
      setFeedback(`Risposta analizzata e classificata per ${item.company_name}.`);
      loadOutreach();
    }
  }

  async function handleMarkStatus(id: number, status: OutreachStatus) {
    await fetch('/api/outreach', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': adminPin,
      },
      body: JSON.stringify({ id, status }),
    });
    loadOutreach();
  }

  async function handleCreateOutreach(e: React.FormEvent) {
    e.preventDefault();
    const batch = batches.find((b) => b.id === Number(newCompany.batch_id));
    const res = await fetch('/api/outreach', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': adminPin,
      },
      body: JSON.stringify({
        ...newCompany,
        batch_name: batch?.name,
        city: batch?.city || newCompany.company_location,
        start_date: batch?.start_date || '',
        end_date: batch?.end_date || '',
      }),
    });
    if (res.ok) {
      setShowNewForm(false);
      setNewCompany({
        ...newCompany,
        company_name: '',
        company_email: '',
        company_phone: '',
      });
      setFeedback('Nuova azienda aggiunta con bozza email pronta.');
      loadOutreach();
    }
  }

  const filteredOutreach =
    selectedBatchId === 'all'
      ? outreach
      : outreach.filter((o) => o.batch_id === selectedBatchId);

  return (
    <div className="space-y-6">
      {/* Header & Batches summary */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-salento-navy flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-salento-gold" />
              Agente Aziende &amp; Gestione Risposte (info@salentodream.eu)
            </h2>
            <p className="text-xs text-slate-500">
              Contatta le aziende caso per caso, traccia la disponibilità e classifica automaticamente le risposte.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowNewForm(!showNewForm)}
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-salento-navy text-white px-4 py-2 rounded-xl hover:bg-salento-blue transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Aggiungi Azienda
          </button>
        </div>

        {/* Batch filter pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedBatchId('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              selectedBatchId === 'all'
                ? 'bg-salento-navy text-white border-salento-navy'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Tutti gli arrivi ({students.length} studenti)
          </button>
          {batches.map((b) => {
            const count = students.filter((s) => s.batch_id === b.id).length;
            const minors = students.filter((s) => s.batch_id === b.id && s.is_minor).length;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBatchId(b.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  selectedBatchId === b.id
                    ? 'bg-salento-blue text-white border-salento-blue'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {b.name} • {count} studenti{minors > 0 ? ` (${minors} min.)` : ''}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div className="text-xs font-semibold bg-sky-50 text-sky-900 border border-sky-200 rounded-xl p-3">
            {feedback}
          </div>
        )}
      </div>

      {/* Add new company form */}
      {showNewForm && (
        <form
          onSubmit={handleCreateOutreach}
          className="bg-white rounded-2xl p-5 border-2 border-salento-blue/30 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-3"
        >
          <select
            value={newCompany.batch_id}
            onChange={(e) => setNewCompany({ ...newCompany, batch_id: Number(e.target.value) })}
            className="border border-slate-300 rounded-xl p-2.5 text-xs"
          >
            {batches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} ({b.city})
              </option>
            ))}
          </select>
          <input
            required
            placeholder="Nome azienda (es. Studio Rossi)"
            value={newCompany.company_name}
            onChange={(e) => setNewCompany({ ...newCompany, company_name: e.target.value })}
            className="border border-slate-300 rounded-xl p-2.5 text-xs"
          />
          <input
            type="email"
            placeholder="Email azienda (es. info@azienda.it)"
            value={newCompany.company_email}
            onChange={(e) => setNewCompany({ ...newCompany, company_email: e.target.value })}
            className="border border-slate-300 rounded-xl p-2.5 text-xs"
          />
          <input
            placeholder="Località (es. Gallipoli)"
            value={newCompany.company_location}
            onChange={(e) => setNewCompany({ ...newCompany, company_location: e.target.value })}
            className="border border-slate-300 rounded-xl p-2.5 text-xs"
          />
          <input
            placeholder="Profilo richiesto"
            value={newCompany.profile}
            onChange={(e) => setNewCompany({ ...newCompany, profile: e.target.value })}
            className="border border-slate-300 rounded-xl p-2.5 text-xs"
          />
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={6}
              value={newCompany.trainees_requested}
              onChange={(e) =>
                setNewCompany({ ...newCompany, trainees_requested: Number(e.target.value) })
              }
              className="w-20 border border-slate-300 rounded-xl p-2.5 text-xs"
            />
            <button
              type="submit"
              className="flex-1 py-2.5 bg-salento-navy text-white text-xs font-bold rounded-xl hover:bg-salento-blue cursor-pointer"
            >
              Crea bozza
            </button>
          </div>
        </form>
      )}

      {/* Outreach cards */}
      {loading ? (
        <p className="text-xs text-slate-500">Caricamento aziende...</p>
      ) : (
        <div className="space-y-4">
          {filteredOutreach.map((item) => {
            const badge = OUTREACH_BADGE[item.status] || OUTREACH_BADGE.draft;
            const currentEmail = emailEdits[item.id] ?? item.company_email ?? '';
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Building2 className="w-4 h-4 text-salento-blue" />
                      <h3 className="font-extrabold text-salento-navy text-sm">
                        {item.company_name}
                      </h3>
                      <span className={`text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full ${badge.cls}`}>
                        {badge.label}
                      </span>
                      {item.has_minors && (
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                          Include minorenni
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600">
                      <strong>Profilo:</strong> {item.profile} • <strong>Posti:</strong>{' '}
                      {item.trainees_requested} • <strong>Zona:</strong> {item.company_location}
                      {item.company_phone ? ` • Tel: ${item.company_phone}` : ''}
                    </p>
                  </div>

                  {/* Email input + Send button */}
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="email"
                      value={currentEmail}
                      onChange={(e) =>
                        setEmailEdits({ ...emailEdits, [item.id]: e.target.value })
                      }
                      placeholder="Inserisci email azienda..."
                      className="border border-slate-300 rounded-xl px-3 py-1.5 text-xs w-56"
                    />
                    <button
                      type="button"
                      onClick={() => handleSendEmail(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold bg-salento-blue text-white px-3.5 py-1.5 rounded-xl hover:bg-salento-navy transition cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" /> Invia Email
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                      className="text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl cursor-pointer"
                    >
                      {expandedId === item.id ? 'Nascondi bozza' : 'Vedi bozza'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setReplyBoxId(replyBoxId === item.id ? null : item.id)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-salento-navy bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-xl cursor-pointer"
                    >
                      <MessageSquareReply className="w-3.5 h-3.5" /> Risposta
                    </button>
                  </div>
                </div>

                {/* Email draft preview */}
                {expandedId === item.id && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs space-y-1.5">
                    <p className="font-bold text-slate-700">Oggetto: {item.subject}</p>
                    <pre className="whitespace-pre-wrap font-sans text-slate-600">
                      {item.body_sent}
                    </pre>
                  </div>
                )}

                {/* Manual reply input */}
                {replyBoxId === item.id && (
                  <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-3 space-y-2">
                    <label className="block text-xs font-bold text-amber-950">
                      Incolla la risposta ricevuta su info@salentodream.eu (l&apos;agente la classifica e prepara il follow-up):
                    </label>
                    <textarea
                      rows={3}
                      value={replyInput}
                      onChange={(e) => setReplyInput(e.target.value)}
                      placeholder="Es. Buongiorno, siamo disponibili ad ospitare 1 studente nel periodo indicato..."
                      className="w-full border border-amber-300 rounded-xl p-2.5 text-xs bg-white"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleLogReply(item)}
                        className="px-3.5 py-1.5 bg-salento-navy text-white text-xs font-bold rounded-xl cursor-pointer"
                      >
                        Analizza &amp; Salva Risposta
                      </button>
                    </div>
                  </div>
                )}

                {/* Received reply + AI suggested follow-up */}
                {item.last_reply_text && (
                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-extrabold text-emerald-950 flex items-center gap-1.5">
                        {item.status === 'replied_available' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : item.status === 'replied_unavailable' ? (
                          <XCircle className="w-4 h-4 text-rose-600" />
                        ) : item.status === 'needs_info' ? (
                          <HelpCircle className="w-4 h-4 text-amber-600" />
                        ) : (
                          <Clock className="w-4 h-4 text-slate-500" />
                        )}
                        Esito rilevato: {item.ai_classification || item.status}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleMarkStatus(item.id, 'confirmed')}
                          className="px-2.5 py-1 bg-emerald-700 text-white font-bold rounded-lg text-[11px] cursor-pointer"
                        >
                          Segna Confermata
                        </button>
                      </div>
                    </div>
                    <p className="text-slate-700 italic">&ldquo;{item.last_reply_text}&rdquo;</p>
                    {item.ai_suggested_reply && (
                      <div className="bg-white border border-emerald-200 rounded-lg p-2.5 space-y-2">
                        <p className="font-bold text-slate-700">Bozza di risposta suggerita:</p>
                        <pre className="whitespace-pre-wrap font-sans text-slate-600">
                          {item.ai_suggested_reply}
                        </pre>
                        <button
                          type="button"
                          onClick={() =>
                            handleSendEmail(item, true, item.ai_suggested_reply || undefined)
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-salento-blue text-white font-bold rounded-lg text-[11px] cursor-pointer"
                        >
                          <Send className="w-3 h-3" /> Invia questa risposta
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
